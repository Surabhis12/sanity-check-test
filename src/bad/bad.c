#include <stdio.h>
#include <string.h>
int main() {
    char buf[10];
    char in[100];
    gets(in);
    strcpy(buf, in);
    return 0;
}
