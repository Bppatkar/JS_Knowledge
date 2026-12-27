//! Write a C program to print "Welcome" on the screen.

/* #include <stdio.h>
int main()
{
    printf("Welcome");
    return 0; // Return 0 to indicate successful execution
} */

// ======================================
//! Write a program to print welcome students on the screen. Print welcome on the first line and students on the second line.

/* #include <stdio.h>
int main()
{
    printf("welcome\nstudents"); // \n is used to print students on the next line
    // printf("welcome\tstudents"); // \t is used to print students after a tab space means students will be printed after a tab space
    // printf("welcome\bstudents"); // \b is used to print students after a backspace means students will be printed after removing the last character of welcome
    // printf("welcome\rstudents"); // \r is used to print students after a carriage return means students will be printed on the same line after welcome
    // printf("welcome\fstudents"); // \f is used to print students after a form feed
    // printf("welcome\\students"); // \\ is used to print a backslash
    // printf("welcome\"students"); // \" is used to print a double quote
    // printf("welcome\'students"); // \' is used to print a single quote
    return 0;
} */
// ======================================
//! Write a program to print value of a variable on the screen.

/* #include <stdio.h>
int main()
{
    int a = 5;
    char b = 'A';
    float c = 4.5;
    double d = 4.9999;

    printf("value of a is %d", a);   // int print krne k liye %d
    printf("value of b is %c", b);   // char print k liye %c
    printf("value of c is %f", c);   // 6 digit aayege decimal k bad , agr sirf 2 chahiye to aisa kro
    printf("value of c is %.2f", c); // now it will print 2 digit after decimal
    printf("value of d is %lf", d);  // double k liye %lf
    return 0;
} */
// ======================================

//! Write printf statement to print following on the screen
/*
consider a = 5 and b = 6;

1) 5, 6
2) a = 5 and b = 6
3) a = 6 & b = 5
4) value of a is 5 and value of b is 6
5) sum of 5 and 6 is 11
6) 5+6=11
 */

/* #include <stdio.h>
int main()
{
    int a = 5;
    int b = 6;
    printf("%d %d", a, b);
    printf("a=%d and b=%d", a, b);
    printf("a=%d & b=%d", b, a);
    printf("value of a is %d and value of b is %d", a, b);
    printf("sum of %d and %d is %d", a, b, a + b);
    printf("%d + %d = %d", a, b, a + b);
    return 0;
} */

// ======================================
//! scanf
//! Write a program to calculate sum of two integer by taking input form user.

/* #include <stdio.h>
int main()
{
    int a;
    int b;
    printf("Enter two numbers");
    scanf("%d%d", &a, &b);
    printf("sum of %d and %d is:- %d", a, b, a + b);
    return 0;
} */
// ======================================

// TODO: **Assignment 1: Input and Output in C Language**
//? 1. Write a program to print Hello Students on the screen.
//? 2. Write a program to print "Hello Students" on the first line and "Students" on the second line.
//? 3. Write a program to print "MySirG" on the screen.
//? 4. Write a program to print '\n' on the screen.
//? 5. Write a program to print '\r' on the screen.
//? 6. Write a program to print "Teacher's Day" on the screen.
//? 7. Write a program to calculate the sum of two integers.
//? 8. Write a program to calculate the square of a given number.
//? 9. Write a program to calculate the area of a rectangle.
//? 10. Write a program to find the area of a circle.

/* #include <stdio.h>
int main()
{
    printf("Hello Students\n");

    printf("Hello Students\nStudents\n");

    printf("MySirG\n");

    printf("\\n\n");

    printf("\\r\n");

    printf("Teacher's Day\n");

    int a, b;
    printf("Enter two integers: ");
    scanf("%d %d", &a, &b);
    printf("Sum of %d and %d is %d\n", a, b, a + b);

    int given;
    printf("Enter a number to find its square: ");
    scanf("%d", &given);
    printf("Square of %d is %d\n", given, given * given);

    int length, width;
    printf("Enter length and width of rectangle: ");
    scanf("%d %d", &length, &width);
    printf("Area of rectangle is %d\n", length * width);

    float radius;
    printf("Enter radius of circle: ");
    scanf("%f", &radius);
    float ans = 3.14f * radius * radius;
    printf("Area of circle is %.2f\n", ans);

    return 0;
}
 */
// ======================================
//! Find output of below
#include <stdio.h>
int main()
{
    int x = printf("ineuron");
    printf("%d", x);
    return 0;
}

/*
The printf function prints the string "ineuron" to the console.
It also returns the number of characters printed. Here, "ineuron" has 7 characters.
Therefore, the value of x becomes 7.

printf("%d", x):
This prints the value of x, which is 7.

The output will be: ineuron7
 */