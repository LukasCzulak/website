export const devlogs = [
    { 
        id: 0, 
        date: "21.03.2026", 
        title: "Step 0: The Goal", 
        content: "My motivation for this project is simple: I want to see if I am capable of writing code that can correctly calculate the result of 123456789^123456789. I had this idea about a year ago when I started learning C++ and it quickly became an interesting adventure! What I thought was a simple challenge turned out to be quite hard. This however isn't just a standard math problem: the result has 998.952.458 digits and takes up roughly 415 MB of RAM just to store in binary. Calculating this in human time is going to require some serious algorithmic optimization." 
    },
    { 
        id: 1, 
        date: "27.03.2026", 
        title: "Step 1: The Setup", 
        content: "When I started the challenge about a year ago, I wasn't really prepared for anything and simply began writing code until I came to the point of having basically no structure: 11+ versions, messy code, no tests, ...This time, I am better prepared. I chose to spent some time on the setup, including CMake for modern build management, Google Test for a better testing structure and a strict .clang-format to keep the codebase professional."
    },
    {
        id: 2,
        date: "31.03.2026", 
        title: "Step 2: The Base-10 Foundation", 
        content: "Instead of jumping straight into complex 64-bit bitwise operations, I decided to start with a 'Base-10' architecture using a std::vector<uint8_t>. By storing one decimal digit per array slot, I was able to implement addition and multiplication exactly like grade-school math. It might not be the most memory-efficient approach yet, but it allowed me to perfectly map out my logic, handle edge cases like carry rollovers, and write a comprehensive Google Test suite to guarantee my math is actually correct. Now that I have a reliable, fully-tested baseline, the next phase is to build the Lexer and Parser so the program can actually read math expressions."
    },
    {
        id: 3,
        date: "19.06.2026",
        title: "Step 3: The break and the Lexer",
        content: "As you can see from the date, I needed to take a break of a few months from this project cause I was busy at university and privately. But now I want to again start working on the BigInts again! Note that I am currently writing my bachelor thesis, though, so it might and will probably happen that the next steps again will have pretty big breaks in them... \n Anyways, when I came back I saw that I already finished one of the next major steps: The Lexer, which I based heavily on my experience teaching OCaml. In general, it is pretty simple with the only exception being that I put the actual BigInt as an optional, such that the conversion from string to actual BigInt happens early in the lexer and can be used after."
    },
    {
        id: 4,
        date: "21.06.2026",
        title: "Step 4: The Parser",
        content: "The next logical step after the Lexer was the Parser and it's creation of an AST. At this point my program only supports addition, multiplication and parentheses, so writing the Parser for was was pretty straight-forward and I decided for a simple recursive Descent parser. It creates the AST, which then simply evaluates its nodes and uses the correct operations to connect them. When called on the root, this will then evaluate the whole tree, returning the final result. \nI am thinking about also writing some kind of AST-optimizer because that sounds like a fun challenge, but I am not sure yet how that could look like, so for now I will focus completing the main functionalities."
    },
    {
        id: 5,
        date: "22.11.2026",
        title: "Step 5: Benchmarking",
        content: "After quite a long break due to my bachelor thesis again, I now caught new motivation to continue on the BigInt. However, the new stop in my TODO list was a reliable benchmarking suite. For this, I decided on using 'googlebenchmark' to match my previous design of having 'googletest' for my regular tests. Now, I can easily measure the performance of my implementations and track my progress."
    },
    {
        id: 6,
        date: "05.12.2026",
        title: "Step 6: Comparisons",
        content: "For my next larger step, I want to implement subtraction. However, since currently, my BigInt are only representing non-negative integers, I need to check whether the subtraction even works or would flow under zero. Therefore, as a preparation, I first implemented the usual comparison operator: '==', '!=', '<', '>', '<=', '>='. Fortunately, for '==' (and therefore also '!=') I can for now simply use the default comparison which will check my digit vector. The other comparators required some actual logic, but can be implemented in a straight forward way by using the \"spaceship\" operator '<=>', which first compares the sizes of the digit vectors and then loops through them."
    },
    {
        id: 7,
        date: "06.12.2026",
        title: "Step 7: Subtraction",
        content: "Now that the standard comparators work, I implemented subtraction, which again was fairly simple to code as it can be seen as the inverse of addition. Therefore, I used the exact same logic as addition, but inverted all operations. The only interesting aspects were dealing with the 'carry' for a digit pair, i.e. the borrow; and the testing which currently has quite the number of edgecases around zero."
    },
    {
        id: 8,
        date: "18.12.2026",
        title: "Step 8: DivMod",
        content: "The next milestone on the way was Division and Modulo operations. They only make sense to be combined to a merged DivMod function that returns both, since the algorithm is exactly the same. DivMod works by iterating through the digits, always keeping track and updating the current remainder and using it to find what digit needs to be inserted in the result. Currently the whole algorithm is far from optimized, but for now I want to focus on easy-to-understand and easy-to-write functions."
    },
];
