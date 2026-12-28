//! write a program to check whether a given number is positive or non-positive
/* #include <stdio.h>
int main()
{
  int a;
  printf("Enter a number\n");
  scanf("%d", &a);
  // if (a <= 0)
  // {
  //   printf("This is a non-positive number");
  // }
  // if (a > 0)
  // {
  //   printf("This is a positive number");
  // }
  if(a<=0){printf("This is a non-positive number");}
  else{printf("This is a positive number");}
  return 0;
} */

// TODO: **Assignment 4: More on Operators in C Language**
//? 31. Write a program to input a three-digit number and display the sum of the digits.
//? 32. Write a program to find the ASCII code of the character '+'.
//? 33. Write a program to print the size of an int, a float, a char, and a double type variable.
//? 34. Write a program to make the last digit of a number zero. (Example: if x=2345 then make it x=2340)
//? 35. Write a program to input a number from the user and also input a digit. Append a digit in the number and print the resulting number. (Example - number=234 and digit=9 then the resulting number is 2349)
//? 36. Assume price of 1 USD is INR 84.23. Write a program to take the amount in INR and convert it into USD.
//? 37. Write a program to take a three-digit number from the user and rotate its digits by one position towards the right. [Example - 472 --> 247]
//? 38. Evaluate an expression involving operators. What will be the value stored in the variable x after executing the following statement: x=10>8>4;
//? 39. What will be the value stored in the variable x after executing the following statement: x=!2>-2;
//? 40. What will be the value stored in the variable x after executing the following statement: x= 3 < 0 && 5 > 0;

/* #include <stdio.h>
int main()
{
  int a;
  printf("Enter a 3 digit number u want to sum\n");
  scanf("%d", &a);
  int thirdlast = a % 10;
  a /= 10;
  int secondlast = a % 10;
  a /= 10;
  int sum = a + secondlast + thirdlast;
  printf("sum of 3 digit is %d", sum);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  char ch = '+';
  printf("ASCII code %c is %d", ch, ch);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  printf("size of int type variable is %zu\n", sizeof(int));
  printf("size of char type variable is %zu\n", sizeof(char));
  printf("size of float type variable is %zu\n", sizeof(float));
  printf("size of double type variable is %zu\n", sizeof(double));
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  printf("Enter a number u want to make a last digit 0\n");
  scanf("%d", &a);
  a = a / 10;
  a = a * 10;
  printf("Here is answer %d", a);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int number, digit;
  printf("Enter a number and digit\n");
  scanf("%d %d", &number, &digit);
  printf("here is answer %d", number * 10 + digit);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  float usd = 84.23;
  printf("Enter a price u want to convert in USD\n");
  scanf("%d", &a);
  printf("converting INR to USD %.2f", a*usd);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  printf("Enter a 3 digit number for reverse\n");
  scanf("%d", &a);
  int lastOne = a % 10;
  a /= 10;
  lastOne *= 100;
  int final = lastOne + a;
  printf("after reversing %d", final);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("x after opartion, %d", x = 10 > 8 > 4);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("x after opartion, %d", x = !2 > -2);
  return 0;
} */
// ======================================
#include <stdio.h>
int main()
{
  int x;
  printf("x after opartion, %d", x = 3 < 0 && 5 > 0);
  return 0;
}
// ======================================
