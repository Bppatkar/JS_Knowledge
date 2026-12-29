// TODO: **Assignment 9: Use any loop**

//?81.Write a program to calculate sum of first N natural numbers.
//?82.Write a program to calculate sum of first N even natural numbers.
//?83.Write a program to calculate sum of first N odd natural numbers.
//?84.Write a program to calculate sum of squares of first N natural numbers.
//?85.Write a program to calculate sum of cubes of first N natural numbers.
//?86.Write a program to calculate factorial of a number.
//?87.Write a program to count digits in a given number.
//?88.Write a program to check whether a given number is a Prime number or not.
//?89.Write a program to calculate LCM of two numbers.
//?90.Write a program to reverse a given number.

/* #include <stdio.h>
int main()
{
  int x, sum = 0;
  printf("enter a number\n");
  scanf("%d", &x);
  for (int i = 1; i <= x; i++)
  {
    sum += i;
  }
  printf("%d\n", sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, sum = 0;
  printf("enter a number\n");
  scanf("%d", &x);
  for (int i = 1; i <= x; i++)
  {
    sum += 2*i;
  }
  printf("%d\n", sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, sum = 0;
  printf("enter a number\n");
  scanf("%d", &x);
  for (int i = 1; i <= x; i++)
  {
    sum += 2 * i - 1;
  }
  printf("%d\n", sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, sum = 0;
  ;
  printf("enter a number\n");
  scanf("%d", &x);
  for (int i = 1; i <= x; i++)
  {
    sum += i * i;
  }
  printf("%d\n", sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, sum = 0;
  ;
  printf("enter a number\n");
  scanf("%d", &x);
  for (int i = 1; i <= x; i++)
  {
    sum += i * i * i;
  }
  printf("%d\n", sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, sum = 1;
  printf("enter a number\n");
  scanf("%d", &x);
  for (int i = x; i >= 1; i--)
  {
    sum *= i;
  }
  printf("%d\n",sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, count = 0;
  printf("enter a number\n");
  scanf("%d", &x);
  if (x == 0)
    return 1;
  while (x > 0)
  {
    x /= 10;
    count++;
  }
  printf("%d", count);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x, isPrime = 1;
  printf("enter a number you want to check if it is prime or not\n");
  scanf("%d", &x);

  if (x <= 1)
    isPrime = 0;
  else
  {
    for (int i = 2; i < x; i++)
    {
      if (x % i == 0)
      {
        isPrime = 0;
        break;
      }
    }
  }

  if (isPrime)
    printf("prime\n");
  else
    printf("not prime\n");

  return 0;
} */
// ======================================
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
//------------------------------
//* Other way to solve
/* #include <stdio.h>
int main()
{
  int x, y;
  printf("enter two number\n");
  scanf("%d %d", &x, &y);
  int flag = 0;
  int lcm = 1;
  int i = 2;

  while (x > 1 || y > 1)
  {
    if (x % i == 0)
    {
      flag = 1;
      x /= i;
    }
    if (y % i == 0)
    {
      flag = 1;
      y /= i;
    }
    if (flag == 1)
    {
      lcm *= i;
      flag = 0;
    }
    else
      i++;
  }
  printf("LCM is %d\n", lcm);
  return 0;
} */

// ======================================
/* #include <stdio.h>
int main()
{
  int x, count = 0;
  printf("enter a number\n");
  scanf("%d", &x);
  int copy = x;
  int result = 0;

  while (copy > 0)
  {
    copy /= 10;
    count++;
  }
  while (x > 0)
  {
    int val = x % 10;
    for (int k = 1; k < count; k++)
      val *= 10;

    result += val;
    x /= 10;
    count--;
  }
  printf("result is %d\n", result);
  return 0;
} */
//------------------------------
//* Other way to solve

#include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);

  int y = 0;
  while (x)
  {
    y = y * 10 + x % 10;
    x /= 10;
  }
  printf("result is %d\n", y);
  return 0;
}
// ======================================
