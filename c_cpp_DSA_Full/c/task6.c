// TODO: **Assignment 6: More on Decision Control Statements**

//?51.Write a program to check whether a given number is a three-digit number or not.
//?52.Write a program which takes the cost price and selling price of a product from the user. Now calculate and print profit or loss percentage.
//?53.Write a program to take marks of 5 subjects from the user. Assume marks are given out of 100 and passing marks is 33. Now display whether the candidate passed the examination or failed.
//?54.Write a program to check whether a given alphabet is in uppercase or lowercase.
//?55.Write a program to check whether a given number is divisible by 3 and divisible by 2.
//?56.Write a program to check whether a given number is divisible by 7 or divisible by 3.
//?57.Write a program to check whether a given number is positive, negative or zero.
//?58.Write a program to check whether a given character is an alphabet (uppercase), an alphabet (lower case), a digit or a special character.
//?59.Write a program which takes the length of the sides of a triangle as an input. Display whether the triangle is valid or not.
//?60.Write a program which takes the month number as an input and display number of days in that month.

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
  int sp, cp;
  printf("enter selling price and cost price: \n");
  scanf("%d %d", &sp, &cp);

  if (cp <= 0)
  {
    printf("Cost price must be greater than zero\n");
  }
  else if (sp > cp)
  {
    double profit = ((double)(sp - cp) / cp) * 100;
    printf("profit by %.2f%%\n", profit);
  }
  else if (sp < cp)
  {
    double loss = ((double)(cp - sp) / cp) * 100;
    printf("loss by %.2f%%\n", loss);
  }
  else
  {
    printf("No profit, no loss\n");
  }

  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a, b, c, d, e;
  printf("enter a marks 5 times\n");
  scanf("%d %d %d %d %d", &a, &b, &c, &d, &e);

  double result = (a + b + c + d + e) / 5.0;

  if (a < 33 || b < 33 || c < 33 || d < 33 || e < 33)
    printf("candidate failed");
  else
    printf("candidate passed with %.2f%%\n", result);

  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  char x;
  printf("enter a alphabet\n");
  scanf("%c", &x);
 // if (x <= 97)
  //   printf("UpperCase %d", x);
  // else
  //   printf("LowerCase %d", x);
  //====================
  // concept 2 more efficient
  if (x >= 'a' && x <= 'z')
    printf("LowerCase");
  else if (x >= 'A' && x <= 'Z')
    printf("UpperCase");
  else printf("Not an Alphabet");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  printf("enter a number\n");
  scanf("%d", &a);

   if (a % 2 == 0 && a % 3 == 0)
    printf("this number is divisible by 3 and 2 also %d", a);
  else
    printf("Not Divisible by 2 and 3");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  printf("enter a number\n");
  scanf("%d", &a);

 if (a % 3 == 0 || a % 7 == 0)
    printf("%d is divisible by 3 or 7", a);
  else
    printf("Not Divisible by 3 or 7");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int x;
  printf("enter a number\n");
  scanf("%d", &x);

  if (x == 0)
    printf("number is zero");
  else if (x > 0)
    printf("number is positive");
  else
    printf("number is negative");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  // char x;
  // printf("enter a alphabet\n");
  // scanf("%c", &x);
  // int result = x;
  // if (result < 47)
  //   printf("special character");
  // else if (result >= 48 && result <= 57)
  //   printf("digits");
  // else if (result < 97)
  //   printf("uppercase");
  // else
  //   printf("lowercase");
  //======================
   char x;
  printf("Enter a alphabet: ");
  scanf("%c", &x);
  if (x >= 'A' && x <= 'Z')
    printf("UpperCase ");
  else if (x >= 'a' && x <= 'z')
    printf("LowerCase ");
  else if (x >= '0' && x <= '9')
    printf("Digits ");
  else
    printf("Special Character");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main() {
 int a, b, c;
  printf("Enter length of Triangle: ");
  scanf("%d %d %d", &a, &b, &c);
  if (a + b > c && b + c > a && c + a > b)
    printf("valid");
  else
    printf("not valid");
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int month;
  printf("enter month number\n");
  scanf("%d", &month);

  if (month == 1 || month == 3 || month == 5 || month == 7 ||
      month == 8 || month == 10 || month == 12)
  {
    printf("31 days");
  }
  else if (month == 4 || month == 6 || month == 9 || month == 11)
  {
    printf("30 days");
  }
  else if (month == 2)
  {
    printf("28 days (29 in a leap year)");
  }
  else
  {
    printf("Invalid month number");
  }

  return 0;
} */
// ======================================
