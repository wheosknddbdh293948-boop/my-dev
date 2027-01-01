// my dev - Windows x64 portable launcher. Built with GNU gcc and binutils.
// Open the bundled offline document in an Edge app window. No server or install.
typedef unsigned short W;
typedef unsigned int DWORD;
typedef unsigned long long SIZE;
#define SYS __attribute__((ms_abi))
extern DWORD SYS GetModuleFileNameW(void*, W*, DWORD);
extern DWORD SYS GetFileAttributesW(const W*);
extern DWORD SYS GetEnvironmentVariableW(const W*, W*, DWORD);
extern void SYS ExitProcess(DWORD) __attribute__((noreturn));
extern int SYS MessageBoxW(void*,const W*,const W*,DWORD);
extern SIZE SYS ShellExecuteW(void*,const W*,const W*,const W*,const W*,int);
static W file[8192], browser[8192], option[26000];
static W *append(W *p,const W *s){while (*s) *p++=*s++;*p=0;return p;}
static int exists(const W *p){DWORD a=GetFileAttributesW(p);return a!=0xffffffff && !(a&16);}
static void fail(void){
 MessageBoxW(0,L"Please unzip the entire package, then open my dev again or open index.html directly.",L"my dev",16);
 ExitProcess(1);
}
static int edge(const W *env){
 DWORD n=GetEnvironmentVariableW(env,browser,8000);
 if(!n||n>=8000)return 0;
 append(browser+n,L"\\Microsoft\\Edge\\Application\\msedge.exe");
 return exists(browser)&&ShellExecuteW(0,L"open",browser,option,0,1)>32;
}
void SYS start(void){
 DWORD n=GetModuleFileNameW(0,file,8000);
 if(!n||n>=8000)fail();
 while(n && file[n-1]!='\\') --n;
 if(!n)fail();
 append(file+n,L"index.html");
 if(!exists(file))fail();
 W *p=append(option,L"--app=\"file:///");
 for(W *q=file;*q;q++){
   if(*q=='%')p=append(p,L"%25");
   else if(*q=='#')p=append(p,L"%23");
   else if(*q==' ')p=append(p,L"%20");
   else *p++=*q=='\\'?'/':*q;
 }
 append(p,L"\"");
 if((file[1]==':' && (edge(L"ProgramFiles(x86)")||edge(L"ProgramFiles")||edge(L"LOCALAPPDATA"))) ||
    ShellExecuteW(0,L"open",file,0,0,1)>32) ExitProcess(0);
 fail();
}
