// TODO: **Assignment 2: More on printf and scanf**
//? 11. Write a program to calculate the average of three integers.
//? 12. Write a program to calculate the circumference of a circle.
//? 13. Write a program to calculate simple interest.
//? 14. Write a program to calculate the volume of a cuboid.
//? 15. Write a program to ask the user about the cost price and selling price of bananas per dozen. Calculate the profit or loss earned upon selling 25 bananas.
//? 16. Write a program to input a character from the user and print its ASCII code.
//? 17. Write a program to input an ASCII code from the user and print its corresponding character.
//? 18. Write a program to input three characters from the user and display the characters with their corresponding ASCII codes.
//? 19. Write a program to take date as an input in below given format and convert the date format and display the result as given below. User Input date format - "DD/MM/YYYY" (27/11/2022) Output format - "Day - DD, Month - MM, Year - YYYY" (Day-27, Month - 07, Year - 2022)
//? 20. Write a program to take time as input in below given format and convert the time format and display the result as given below. User Input date format - "HH:MM" Output format - "HH hour and MM Minute"

/* #include <stdio.h>
int main()
{
  int a;
  int b;
  int c;
  printf("Enter 3 number you want a average \n");
  scanf("%d%d%d", &a, &b, &c);
  printf("average is: %.2f", (a + b + c) / 3.0);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int radius;
  printf("Enter radius for find circumference of circle");
  scanf("%d", &radius);
  printf("circumference is %0.2f", 2 * 3.14 * radius);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int p;
  int r;
  int t;
  printf("Enter principle rate and time to calculate SI");
  scanf("%d%d%d", &p, &r, &t);
  printf("SI is %.2f", (p * r * t) / 100.0);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int length, width, height;
  printf("Enter length,width and height");
  scanf("%d%d%d", &length, &width, &height);
  printf("volume of cuboid is: %d", length * width * height);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  float cp, sp;
  printf("Enter cost price and selling price of banana per dozen");
  scanf("%f%f", &cp, &sp);
  printf("profit and loss for selling 25 bananas is: %0.2f", ((sp - cp) / 12.0) * 25.0);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  char a;
  printf("Enter a character");
  scanf("%c", &a);
  printf("ASCII code of %c is %d", a, a);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int a;
  printf("Enter a number");
  scanf("%d", &a);
  printf("Corosponding character of %d of ASCII code is %c", a, a);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  char a, b, c;
  printf("Enter three character");
  scanf(" %c %c %c", &a, &b, &c);
  printf("ASCII code of %c,%c,%c is %d,%d,%d", a, b, c, a, b, c);
  return 0;
} */
// ======================================
/* #include <stdio.h>
int main()
{
  int date, month, year;
  printf("Enter date (dd/mm/yyyy)");
  scanf("%d/%d/%d", &date, &month, &year);
  printf("Day - %02d, Month - %02d,Year - %04d", date, month, year);
  return 0;
} */
// ======================================
#include <stdio.h>
int main()
{
  int hour, min;
  printf("Enter time (HH:MM)");
  scanf("%d:%d", &hour, &min);
  printf("%02d hour and %02d Minute", hour, min);
  return 0;
}
// ======================================
