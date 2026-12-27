// TODO: **Assignment 3: Operators in C Language**
//? 21. Write a program to calculate the size of a character constant.
//? 22. Write a program to calculate the size of a real constant.
//? 23. Write a program with one char type variable. Assign 'A' in the variable. Now change the value of variable from 'A' to 'B' using increment operator.
//? 24. Write a program to print the unit digit of a given number. [unit digit means right most digit]
//? 25. Write a program to print a given number without its last digit.
//? 26. Write a program to swap the values of two int variables.
//? 27. Write a program to swap the values of two int variables without using a third variable.
//? 28. Write a program to swap values of two int variables without using third variable and without using +, - operators. [Note: that this can cause issues if b is zero]
//? 29. Write a program to swap the values of two int variables without using a third variable and without using arithmetic operators.
//? 30. Write a program to swap the values of two int variables using a single-line arithmetic expression.

#include <stdio.h>
int main()
{
  printf("size is %zu", sizeof('b'));
  return 0;
}
// ======================================
/* #include <stdio.h>
int main()
{
  printf("size of real constant is %zu", sizeof(1.1));
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  char ok = 'A';
 printf("Before: %c\n", ok);
ok++;
printf("After: %c\n", ok);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  printf("Enter any digit u want see the unit digit of it\n");
  scanf("%d", &a);
  printf("Unit digit of %d is %d", a, a % 10);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  printf("Enter any digit u want see without last digit \n");
  scanf("%d", &a);
  a /= 10;
  printf("number without last digit is %d ", a);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a = 5, b = 6;
  printf("before swap, a = %d and b = %d\n", a, b);
  int temp = a;
  a = b;
  b = temp;
  printf("after swap, a = %d and b = %d", a, b);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a = 5, b = 0;
  printf("before swap, a = %d and b = %d\n", a, b);
  a = a + b;
  b = a - b;
  a = a - b;
  printf("after swap, a = %d and b = %d", a, b);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a = 5, b = 6;
  printf("before swap, a = %d and b = %d\n", a, b);
  a = a * b;
  b = a / b;
  a = a / b;
  printf("after swap, a = %d and b = %d", a, b);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a = 5, b = 6;
  printf("before swap, a = %d and b = %d\n", a, b);
  a = a ^ b;
  b = a ^ b;
  a = a ^ b;
  printf("after swap, a = %d and b = %d", a, b);
  printf("we are using xor operator");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a = 5, b = 6;
  printf("before swap, a = %d and b = %d\n", a, b);
  // a = (a * b) / (b = a);
  // a = a + b - (b = a);
  
  // Note: In strict standard C, mutating 'b' while reading 'a' in the same
    // full expression can still trigger compiler warnings / UB depending on rules.
    b = (a + b) - (a = b);
  printf("after swap, a = %d and b = %d", a, b);
  return 0;
} */
// ======================================
