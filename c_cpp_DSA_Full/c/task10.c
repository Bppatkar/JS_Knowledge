// TODO: **Assignment 10: Level up with loops**

//?91.Write a program to find the Nth term of the Fibonacci series.
//?92.Write a program to print first N terms of Fibonacci series.
//?93.Write a program to check whether a given number is there in the Fibonacci series or not.
//?94.Write a program to calculate HCF of two numbers.
//?95.Write a program to check whether two given numbers are co-prime numbers or not.
//?96.Write a program to print all Prime numbers under 100.
//?97.Write a program to print all Prime numbers between two given numbers.
//?98.Write a program to find next Prime number of a given number.
//?99.Write a program to check whether a given number is an Armstrong number or not.
//?100.Write a program to print all Armstrong numbers under 1000.

/* #include <stdio.h>
int main()
{
  int a = -1, b = 1;
  int x, sum = 0;
  printf("Enter a number\n");
  scanf("%d", &x);

  for (int i = 0; i < x; i++)
  {
    sum = a + b;
    a = b;
    b = sum;
  }
  printf("%d", sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a = -1, b = 1;
  int x, sum = 0;
  printf("Enter a number\n");
  scanf("%d", &x);

  for (int i = 0; i < x; i++)
  {
    sum = a + b;
    printf("%d ", sum);
    a = b;
    b = sum;
  }
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a = 0, b = 1;
  int x, sum = 0;
  printf("Enter a number u want to search in fibonacci\n");
  scanf("%d", &x);

  for (int i = 2; i <= x; i++)
  {
    sum = a + b;
    a = b;
    b = sum;

    if (sum >= x)
      break;
  }
  if (sum == x)
    printf("yes this number is in fibonacci series");
  else
    printf("No ! this number is in fibonacci series");

  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, y, i;
  printf("enter two number to find lcm\n");
  scanf("%d %d", &x, &y);

  for (i = x > y ? x : y; i >= 1; i--)
  {
    if (x % i == 0 && y % i == 0)
      break;
  }
  printf(" HCF is %d", i);

  return 0;
} */
//------------LCM--------------
/* #include <stdio.h>
int main()
{
  int x, y;
  printf("enter two number to find lcm\n");
  scanf("%d %d", &x, &y);
  int max = (x < y) ? y : x;
  int lcm = max;

  while (1)
  {
    if (lcm % x == 0 && lcm % y == 0)
      break;

    lcm += max;
  }
  printf("LCM of %d and %d is %d", x, y, lcm);
  return 0;
} */
// =====================================
/*
#include <stdio.h>
int main()
{
  int x, y, i;
  printf("enter two numbers to check co-prime\n");
  scanf("%d %d", &x, &y);

  for (i = x > y ? x : y; i >= 1; i--)
  {
    if (x % i == 0 && y % i == 0)
      break;
  }
  if (i == 1)
    printf("co prime");
  else
    printf("Not co-prime");
  return 0;
} */
// ======================================
/*
#include <stdio.h>
int main()
{

  for (int i = 1; i <= 100; i++)
    for (int j = 2; j <= i; j++)
      if (i % j == 0)
        if (i != j)
          break;
        else
          printf("%d\n", j);

  return 0;
} */
// ======================================

/* #include <stdio.h>
int main()
{
  int x, y;
  printf("Enter two number\n");
  scanf("%d%d", &x, &y);

  for (int i = x; i <= y; i++)
    for (int j = 2; j <= i; j++)
      if (i % j == 0)
        if (i != j)
          break;
        else
          printf("%d\n", j);

  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, isPrime = 0;
  printf("Enter a number\n");
  scanf("%d", &x);

  for (int i = x + 1;; i++)
  {
    for (int j = 2; j <= i; j++)
    {
      if (i % j == 0)
        if (i != j)
          break;
        else
        {
          printf("%d\n", j);
          isPrime = 1;
        }
    }
    if (isPrime)
      break;
  }
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, count = 0, total = 0;
  printf("Enter a number: \n");
  scanf("%d", &x);
  int copy, copied;
  copy = x;
  copied = x;

  while (copy > 0)
  {
    copy /= 10;
    count++;
  }

  // taking every last number and multiply by 3 times for cube and storing and summing up
  int val = 1;
  while (x > 0)
  {
    int lastOne = x % 10;
    for (int i = 0; i < count; i++)
      val *= lastOne;

    total += val;
    x /= 10;
    val = 1;
  }
  if (total == copied)
    printf("Armstrong");
  else
    printf("Not armstrong");
  return 0;
} */
// ======================================
// Online C compiler (editor)
// Write and run C online using this editor.

#include <stdio.h>
int main()
{

  for (int i = 1; i < 1000; i++)
  {

    int count = 0, total = 0, copy = i, copied = i;

    while (copy > 0)
    {
      copy /= 10;
      count++;
    }

    // taking every last number and multiply by 3 times for cube and storing and summing up
    int x = i;
    while (x > 0)
    {
      int lastOne = x % 10;
      int val = 1;

      for (int j = 0; j < count; j++)
        val *= lastOne;

      total += val;
      x /= 10;
    }
    if (total == copied)
      printf("%d\n", i);
  }
  return 0;
}
// ======================================
