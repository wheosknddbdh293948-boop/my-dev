#!/usr/bin/env bash
# Linux x86_64, gcc + GNU ld with i386pep emulation
set -eu
cd "$(dirname "$0")"
mkdir -p release
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
gcc -O2 -ffreestanding -fno-stack-protector -fpie -mno-red-zone -fshort-wchar -fno-asynchronous-unwind-tables -fno-ident -c desktop.c -o "$tmp/start.o"
echo 'LIBRARY KERNEL32.dll
EXPORTS
GetModuleFileNameW
GetFileAttributesW
GetEnvironmentVariableW
ExitProcess' > "$tmp/kernel.def"
printf 'LIBRARY USER32.dll\nEXPORTS\nMessageBoxW\n' > "$tmp/user.def"
printf 'LIBRARY SHELL32.dll\nEXPORTS\nShellExecuteW\n' > "$tmp/shell.def"
# Generate import libraries from the named Windows exports.
echo '.text' | as -o "$tmp/empty.o"
for lib in kernel user shell; do
  args=()
  while read -r sym; do args+=("--defsym=$sym=0x401000"); done < <(tail -n+3 "$tmp/$lib.def")
  ld -mi386pep -shared -e 0 --image-base 0x400000 -o "$tmp/$lib.dll" --out-implib "$tmp/$lib.a" "$tmp/empty.o" "$tmp/$lib.def" "${args[@]}"
done
ld -mi386pep --no-insert-timestamp --subsystem windows --image-base 0x400000 -e start -s -o "release/my dev.exe" "$tmp/start.o" "$tmp"/*.a
cp index.html app.js engine.js style.css logo.svg pixel.svg release/
