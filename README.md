


# _# Bouillon`{Code}`_



## Overview

Dear reader, **BouillonCode** is a [concatenative language](https://concatenative.org/wiki/view/Concatenative%20language) that uses a data set instead of a data stack. AFAIK the only language of its kind. If it is not the only language based on this "trick", I'd love to hear about other experiments that might have been conducted!

In BouillonCode, everything is either a number, a string, or a collection (a set).

```
{
    { 1 2 3 4 }
    { a collection of 6 strings and 2 numbers }
    {
        nested collections
        { infinite { depth } }
    }
    several nospace strings
    "one string with spaces"
    one-string-without-spaces
}
```

Equality treats a number and its string representation as being the same value, literally. So if we write `{ 123 "123" 123 }` the language only sees `{ 123 }` anyway, because _our collections_ are sets, and sets can contain only 1 occurrence of a given value.



## Basic syntax equivalences



But I'm lying a little here, because in reality our collections are more than regular sets. Our `Collection` type is a set, extended with another associated set called "meta" (and we call the main set "data"). However, in order to keep things interesting, the entire BouillonCode language uses exclusively the main "data" set, in all its built-in vocabulary. The "meta" set is simply available to the user-programmer, for any purpose.

So for this project, we went with **4 regular ways to express the same** thing:

```
    { 2 4 6 8 + }

    [| 2 4 6 8 + ]

    #: 2 4 6 8 + .

    #{ 2 4 6 8 + }
```

The 4 base syntaxes are:

```
    [ meta | data ]

    # meta : data .

    # meta { data }

    { data }
```

- **Short form**
    - The shortest syntax `{ data }` is best used when we have nothing to say about "meta", and no use of anything from it: we don't even mention it. It's our everyday "short form".

- **Block form**
    - Then we have the `[ meta | data ]` symmetric "block form", for situations where there's a lot of meta, or for inline tagging.

- **Line form**
    - The `# meta : data.` syntax is a "line form" designed for textual one-liners, bullet lists, etc. A comma `,` can also be used as terminator.

- **Section form**
    - Finally, there's a `# meta { data }` syntax called "section form" because it looks like the infamous child of a markdown section and a C function.





## Collection nests



Nesting collections lets us do what sets can't: thanks to collection nests, a functor form can associate correctly the arguments to its parameters.

For example, in the factorial mock-up below, we want to test whether `n < 2` or not. We're doing:
- Put the operator `<` and its right-side operand `2` in a collection A `{ < 2 }`.
- Put that collection A and the left-side operand `n` in a collection B `{ n { < 2 }}`.
- Put that collection B where we want the boolean result to appear.



## Fallthrough parameter/argument associations



Generally speaking, the format is:

```
{
    {
        {
            {
                function argument-1
            }
            argument-2
        }
        argument-3
    }
    argument-4
}

"...etc."
```

In such a case, the `function` will gather its arguments one by one, in order. That `function-argument-1` is the same function with one of its with one of its parameters paired to its arguments.

```
{
    {
        {
            function-argument-1
            argument-2
        }
        argument-3
    }
    argument-4
}

"...etc."
```



And thus, this is how we can associate parameters and arguments in a world of sets, and define shapes that can be recognized as functions.



```

{
    { define factorial }
    {
        { { define n } input }
        { n { < 2 } }
        {
            if true { output 1 }
        }
        {
            if false
            { output { * n { factorial { + n -1 } } } }
        }
    }
}

```



```

{
    {
        { DIR "./my work folder" }

        { { FILE "/draft.txt" } "the content of the draft" }

        {
            { DIR "side-project" }

            { { FILE "/design-doc.md" } "# my wonderful stuff" }

            "But our DIR can also take wild data like texts and numbers floating around, and of course any nested collection structure you'd want."

            { example-of nest }
        }
    }
}


```

