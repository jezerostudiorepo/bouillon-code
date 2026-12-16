


# _# Bouillon`{Code}`_



## Overview

_Dear reader, **BouillonCode** is a language that uses a data set, where many concatenative languages use a data stack. AFAIK BouillonCode is the only language that does this. If there is another language based on this "trick" somewhere, I'd love to hear about any experiment that might have been conducted! Enjoy!_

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



## Rationale

Using sets for everything, we're essentially forcing ourselves to work with one hand tied behind our backs. Why would we do that?

- **The most immediate challenge** is to identify items or arguments, but not by position or index, and not by key, since we're working with a set. _For more details, see the trick at [Collection nests](#collection-nests-the-trick)_.

- **The expected benefit** is a programming environment things never need to be wired-up: in BouillonCode, everything from the humble addition to a module import, is a simple drop-in, somewhere in our casserole, to add functionalities where needed.

> The language will probably feel clunky on simple low-level things, e.g. `{ n { < 2 } }`, and more in its element when a high-level situation needs to be created, described, and animated, e.g. `{ I'm home }`.



## Basic syntax equivalences

In reality our collections are more than regular sets. Our `Collection` type is a set extended with another associated set called "meta" (and we call the main set "data"). A pair of sets.

However, in order to keep things interesting, the entire BouillonCode language uses exclusively the main "data" set, in all its built-in vocabulary. The "meta" set is only available to the user-programmer, for any purpose (or fun), and maybe also to justify the usage of a name like "collections", just because I found the word "set" awful in a language's name. Usage of "meta" is entirely optional, and outside the language itself.

Anyway for this project, we went with **4 regular ways to express the same** thing:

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

- **Set form** - The shortest syntax `{ data }` is best used when we have nothing to say about "meta", and no use of anything from it: we don't even mention it. It's our everyday short "set form".

- **Block form** - Then we have the emblematic `[ meta | data ]` "block form", for situations where there's a lot of meta, or, on the contrary, for lightweight inline tagging.

- **Line form** - The `# meta : data.` syntax is a "line form" designed for textual one-liners, bullet lists, etc. A comma `,` can also be used as terminator.

- **Section form** - Finally, there's a `# meta { data }` syntax called "section form" because it looks like the infamous child of a markdown section and a C function.





## Collection nests (the trick)

✘ Nesting collections lets us do what sets alone can't: thanks to collection nests, a function can associate correctly the call arguments to its parameters.

For example, in the factorial mock-up below, we want to test whether `n < 2` or not. We're doing:
- Put the operator `<` and its right-side operand `2` in a collection A `{ < 2 }`.
- Put that collection A and the left-side operand `n` in a collection B `{ n { < 2 }}`.
- Put that collection B where we want the boolean result to appear.

```
{ < 2 }
{ n { < 2 } }
{ n { < 2 } } false
```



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

In such a case, the `function` will gather its arguments one by one, in order. That `function-argument-1` is the same function with its first parameter paired to its first arguments.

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

