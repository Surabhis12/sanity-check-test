// Intentionally flawed sample used to test sanity-check-action.
#include <stdio.h>
#include <string.h>
int main() {
    char buf[10];
    char in[100];
    gets(in);
    strcpy(buf, in);
    return 0;
}
