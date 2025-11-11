#!/usr/bin/env python3
"""
Comprehensive WASM Analysis Tool
For large WebAssembly files with thousands of functions
"""

import re
import os
import subprocess
import json
from collections import defaultdict

class WasmAnalyzer:
    def __init__(self, wasm_bin="app-st.wasm.bin"):
        self.wasm_bin = wasm_bin
        self.decompiled_file = "app-st-decompiled.c"
        self.stats = {}
        
    def run_objdump(self):
        """Run wasm-objdump to get detailed information"""
        print("Running wasm-objdump analysis...")
        
        try:
            # Get full dump
            result = subprocess.run(
                ['wasm-objdump', '-x', self.wasm_bin],
                capture_output=True,
                text=True
            )
            
            if result.returncode != 0:
                print(f"Error running wasm-objdump: {result.stderr}")
                return None
            
            return result.stdout
            
        except Exception as e:
            print(f"Error: {e}")
            return None
    
    def parse_objdump(self, dump_output):
        """Parse objdump output for statistics"""
        
        if not dump_output:
            return
        
        # Count sections
        sections = re.findall(r'Section Details:\n\n(\w+):', dump_output)
        
        # Extract imports
        import_pattern = r'- func\[\d+\] sig=\d+ <(.+?)> <- (.+?)\.(.+)'
        imports = re.findall(import_pattern, dump_output)
        
        # Extract exports
        export_pattern = r'- (\w+)\[\d+\] -> "(.+?)"'
        exports = re.findall(export_pattern, dump_output)
        
        # Extract memory info
        memory_pattern = r'- memory\[\d+\] pages: initial=(\d+) max=(\d+)'
        memory = re.findall(memory_pattern, dump_output)
        
        # Extract table info
        table_pattern = r'- table\[\d+\] type=funcref initial=(\d+)'
        tables = re.findall(table_pattern, dump_output)
        
        self.stats['imports'] = imports
        self.stats['exports'] = exports
        self.stats['memory'] = memory
        self.stats['tables'] = tables
        self.stats['sections'] = sections
        
        print(f"  Found {len(imports)} imports")
        print(f"  Found {len(exports)} exports")
        print(f"  Found {len(memory)} memory declarations")
        print(f"  Found {len(tables)} tables")
    
    def decompile(self):
        """Decompile WASM to C"""
        print(f"\nDecompiling {self.wasm_bin}...")
        
        try:
            result = subprocess.run(
                ['wasm-decompile', self.wasm_bin, '-o', self.decompiled_file],
                capture_output=True,
                text=True
            )
            
            if result.returncode != 0:
                print(f"Error decompiling: {result.stderr}")
                return False
            
            if os.path.exists(self.decompiled_file):
                size = os.path.getsize(self.decompiled_file)
                print(f"✓ Decompiled to {self.decompiled_file}")
                print(f"  Size: {size:,} bytes ({size/1024/1024:.2f} MB)")
                
                with open(self.decompiled_file, 'r') as f:
                    lines = len(f.readlines())
                print(f"  Lines: {lines:,}")
                
                return True
            
        except Exception as e:
            print(f"Error: {e}")
            return False
    
    def analyze_decompiled(self):
        """Analyze the decompiled C code"""
        
        if not os.path.exists(self.decompiled_file):
            print(f"Decompiled file not found: {self.decompiled_file}")
            return
        
        print(f"\nAnalyzing {self.decompiled_file}...")
        
        with open(self.decompiled_file, 'r') as f:
            content = f.read()
        
        # Extract function definitions
        func_pattern = r'(?:export )?function (\w+)\(([^)]*)\)(?:\s*:\s*(\w+))?'
        functions = re.findall(func_pattern, content)
        
        # Categorize functions
        exported_funcs = re.findall(r'export function (\w+)', content)
        import_funcs = re.findall(r'import function (\w+)', content)
        
        # Count instruction types
        instruction_counts = {
            'load': len(re.findall(r'\bload\w*\(', content)),
            'store': len(re.findall(r'\bstore\w*\(', content)),
            'call': len(re.findall(r'\bcall\s+', content)),
            'if': content.count(' if ('),
            'loop': content.count('loop '),
            'select': content.count('select('),
            'memory_grow': content.count('memory.grow'),
            'memory_size': content.count('memory.size'),
        }
        
        self.stats['functions'] = {
            'total': len(functions),
            'exported': len(exported_funcs),
            'imported': len(import_funcs),
            'internal': len(functions) - len(exported_funcs) - len(import_funcs)
        }
        
        self.stats['instructions'] = instruction_counts
        self.stats['function_list'] = functions
        self.stats['exported_names'] = exported_funcs
        self.stats['imported_names'] = import_funcs
        
        return functions
    
    def generate_reports(self):
        """Generate analysis reports"""
        
        # Report 1: Summary
        with open("wasm_analysis_summary.txt", 'w') as f:
            f.write("=" * 70 + "\n")
            f.write("WEBASSEMBLY MODULE ANALYSIS SUMMARY\n")
            f.write("=" * 70 + "\n\n")
            
            f.write(f"Binary File: {self.wasm_bin}\n")
            f.write(f"Size: {os.path.getsize(self.wasm_bin):,} bytes\n\n")
            
            if 'functions' in self.stats:
                f.write("FUNCTIONS:\n")
                f.write("-" * 70 + "\n")
                f.write(f"  Total Functions: {self.stats['functions']['total']:,}\n")
                f.write(f"  Imported: {self.stats['functions']['imported']:,}\n")
                f.write(f"  Exported: {self.stats['functions']['exported']:,}\n")
                f.write(f"  Internal: {self.stats['functions']['internal']:,}\n\n")
            
            if 'instructions' in self.stats:
                f.write("INSTRUCTIONS (approximate counts):\n")
                f.write("-" * 70 + "\n")
                for instr, count in sorted(self.stats['instructions'].items()):
                    f.write(f"  {instr:20s}: {count:,}\n")
                f.write("\n")
            
            if 'memory' in self.stats and self.stats['memory']:
                f.write("MEMORY:\n")
                f.write("-" * 70 + "\n")
                for initial, max_pages in self.stats['memory']:
                    f.write(f"  Initial: {initial} pages ({int(initial)*64} KB)\n")
                    f.write(f"  Maximum: {max_pages} pages ({int(max_pages)*64} KB)\n\n")
            
            if 'tables' in self.stats and self.stats['tables']:
                f.write("TABLES:\n")
                f.write("-" * 70 + "\n")
                for size in self.stats['tables']:
                    f.write(f"  Function table size: {size}\n\n")
        
        print("✓ Summary saved to: wasm_analysis_summary.txt")
        
        # Report 2: Imported Functions
        if 'imported_names' in self.stats:
            with open("wasm_imports.txt", 'w') as f:
                f.write("IMPORTED FUNCTIONS\n")
                f.write("=" * 70 + "\n\n")
                for i, func in enumerate(sorted(self.stats['imported_names']), 1):
                    f.write(f"{i:5d}. {func}\n")
            print(f"✓ Imports saved to: wasm_imports.txt ({len(self.stats['imported_names'])} functions)")
        
        # Report 3: Exported Functions
        if 'exported_names' in self.stats:
            with open("wasm_exports.txt", 'w') as f:
                f.write("EXPORTED FUNCTIONS\n")
                f.write("=" * 70 + "\n\n")
                for i, func in enumerate(sorted(self.stats['exported_names']), 1):
                    f.write(f"{i:5d}. {func}\n")
            print(f"✓ Exports saved to: wasm_exports.txt ({len(self.stats['exported_names'])} functions)")
        
        # Report 4: All Functions with Signatures
        if 'function_list' in self.stats:
            with open("wasm_all_functions.txt", 'w') as f:
                f.write("ALL FUNCTIONS WITH SIGNATURES\n")
                f.write("=" * 70 + "\n\n")
                for i, (name, params, return_type) in enumerate(self.stats['function_list'], 1):
                    ret = f" -> {return_type}" if return_type else ""
                    f.write(f"{i:5d}. {name}({params}){ret}\n")
            print(f"✓ All functions saved to: wasm_all_functions.txt ({len(self.stats['function_list'])} functions)")
        
        # Report 5: Split decompiled code into manageable chunks
        if os.path.exists(self.decompiled_file):
            self.split_decompiled_code()
    
    def split_decompiled_code(self, lines_per_file=2000):
        """Split large decompiled file into smaller chunks"""
        
        print(f"\nSplitting decompiled code into chunks of {lines_per_file} lines...")
        
        os.makedirs("decompiled_chunks", exist_ok=True)
        
        with open(self.decompiled_file, 'r') as f:
            lines = f.readlines()
        
        total_lines = len(lines)
        num_files = (total_lines + lines_per_file - 1) // lines_per_file
        
        for i in range(0, total_lines, lines_per_file):
            chunk_num = i // lines_per_file + 1
            chunk_file = f"decompiled_chunks/part_{chunk_num:03d}.c"
            
            with open(chunk_file, 'w') as f:
                f.writelines(lines[i:i+lines_per_file])
            
            print(f"  Created {chunk_file}")
        
        print(f"✓ Split into {num_files} files in decompiled_chunks/")
    
    def run_full_analysis(self):
        """Run complete analysis pipeline"""
        
        print("=" * 70)
        print("COMPREHENSIVE WASM ANALYSIS")
        print("=" * 70)
        
        # Step 1: Run objdump
        dump_output = self.run_objdump()
        if dump_output:
            self.parse_objdump(dump_output)
            
            # Save raw objdump output
            with open("wasm_objdump_full.txt", 'w') as f:
                f.write(dump_output)
            print("✓ Full objdump saved to: wasm_objdump_full.txt")
        
        # Step 2: Decompile
        if self.decompile():
            # Step 3: Analyze decompiled code
            self.analyze_decompiled()
            
            # Step 4: Generate reports
            print("\nGenerating reports...")
            self.generate_reports()
        
        print("\n" + "=" * 70)
        print("✓ ANALYSIS COMPLETE")
        print("=" * 70)
        
        # Print summary
        if 'functions' in self.stats:
            print(f"\nTotal Functions: {self.stats['functions']['total']:,}")
            print(f"Decompiled File: {self.decompiled_file}")
            print(f"\nGenerated Files:")
            print("  - wasm_analysis_summary.txt")
            print("  - wasm_imports.txt")
            print("  - wasm_exports.txt")
            print("  - wasm_all_functions.txt")
            print("  - wasm_objdump_full.txt")
            print("  - decompiled_chunks/ (directory)")

def main():
    analyzer = WasmAnalyzer("app-st.wasm.bin")
    analyzer.run_full_analysis()

if __name__ == "__main__":
    main()