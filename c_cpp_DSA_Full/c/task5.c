// TODO: **Assignment 5: Decision Control Statements**

//?41.Write a program to check whether a given number is positive or non-positive.
//?42.Write a program to check whether a given number is divisible by 5 or not.
//?43.Write a program to check whether a given number is an even number or an odd number.
//?44.Write a program to check whether a given number is an even number or an odd number without using % operator.
//?45.Write a program to check whether the given number is even or odd using a bitwise operator.
//?46.Write a program to check whether a given number is a three-digit number or not.
//?47.Write a program to print greater between two numbers. Print one number if both are the same.
//?48.Write a program to check whether roots of a given quadratic equation are real & distinct, real & equal or imaginary roots.
//?49.Write a program to check whether a given year is a leap year or not.
//?50.Write a program to find the greatest among three given numbers. Print the number once if the greatest number appears two or three times.

/* #include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);
  if (x <= 0)
    printf("number is non-positive");
  else
    printf("number is positive");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);
  if (x % 5 == 0)
    printf("divisible by 5");
  else
    printf("not divisible by 5");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);
  if (x % 2 == 0)
    printf("even");
  else
    printf("odd");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);
  if ((x / 2) * 2 == x)
    printf("even");
  else
    printf("odd");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);
  if (x & 1)
    printf("odd");
  else
    printf("even");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);
  if ((x >= 100 && x <= 999) || (x <= -100 && x >= -999))
    printf("It is a three digit number");
  else
    printf("It is not a three digit number");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, y;
  printf("enter two number\n");
  scanf("%d %d", &x, &y);
  if (x > y)
    printf("%d is greater", x);
  else if (x == y)
    printf("%d is greater", x);
  else
    printf("%d is greater number", y);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  double a, b, c;
  printf("enter coefficients a, b, c: \n");
  scanf("%lf %lf %lf", &a, &b, &c);

  if (a == 0)
  {
    printf("This is not a quadratic equation");
    return 0;
  }

  double D = b * b - 4 * a * c;
  if (D > 0)
    printf("Roots are real and distinct");
  else if (D == 0)
    printf("Roots are real and equal");
  else
    printf("Roots are imaginary");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int year;
  printf("enter year \n");
  scanf("%d", &year);
  if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0))
    printf("leap year");
  else
    printf("not a leap year");
  return 0;
} */
// ======================================
//?50.Write a program to find the greatest among three given numbers. Print the number once if the greatest number appears two or three times.
#include <stdio.h>
int main()
{
  int x, y, z;
  printf("enter three number\n");
  scanf("%d %d %d", &x, &y, &z);
  if (x >= y && x >= z)
    printf("%d is greater", x);
  else if (y >= x && y >= z)
    printf("%d is greater", y);
  else
    printf("%d is greater", z);

  return 0;
}
// ======================================
