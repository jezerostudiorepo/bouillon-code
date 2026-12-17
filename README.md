


# _# Bouillon`{Code}`_

> _Dear reader, **BouillonCode** is a language that uses a data set, where many concatenative languages use a data stack. AFAIK BouillonCode is the only language that does this, but if there is another language based on this "trick" somewhere, I'd love to hear about any experiment that might have been conducted! Enjoy!_



## Overview

In BouillonCode, everything is either a number, a string, or a collection (a set).

```
{
    { 1 2 3 4 }
    { a collection of 6 strings and 2 numbers }
    {
        nested collections
        { infinite { depth } }
    }
    several strings without spaces
    "one string with spaces"
    one-string-without-spaces
}
```

Equality treats a number and its string representation as being the same value, literally. So if we write `{ 123 "123" 123 }` the language only sees `{ 123 }` anyway, because _our collections_ are sets, and sets can contain only 1 occurrence of a given value.



## Rationale

Using sets for everything is like working with one hand tied behind our backs. Why would we do that?

- **The most immediate challenge** is to still be able to identify items or arguments, but not by position or index, and not by key, since we're working with a set. _For details, see [collection nests](#collection-nests)_.

- **The expected benefit** is a programming environment where things never need to be "wired-up": from a humble addition to the full module import system, **everything is a simple piece of BouillonCode thrown somewhere into the casserole**, to add functionality where needed.

> The language will probably feel clunky for simple low-level tasks, e.g. `{ n { < 2 } }`, and more in its element when a high-level situation needs to be created, described, and animated, e.g. `{ I'm home }`.




## Basic syntax equivalencies

In reality our `collection` type is a Set type extended with an associated secondary set called "meta" that can be used for any purpose, or just for fun (while we call the main set "data"). So:
- A secondary `meta` set _(that the collection has)_,
- And the normal `data` set _(that the collection is)_.

However to keep things interesting, the BouillonCode runtime and built-in vocabulary both rely exclusively on the normal `data` set of a collection, while usage of the `meta` secondary set stays optional. (After all, it wouldn't be a language based on sets if the base type needed to be more than a regular Set type.)

Without philosophishing too much, the "meta" secondary set exists because it makes sense. The meta part of a collection is userland, by definition. If BouillonCode itself is meant to stay a tool, then it shouldn't know anything "meta". Data might know `650`. Meta might add `[ Milk Litre | 650 ]`.

Reading and writing the meta part of a collection is very easy from user code. For this project, we went with **four regular ways to express the same thing**:

```
    { 2 4 6 8 + }

    #{ 2 4 6 8 + }

    #: 2 4 6 8 + .

    [| 2 4 6 8 + ]
```

The 4 base syntaxes are:

```
    { data }

    # meta { data }

    # meta : data .

    [ meta | data ]
```

- **Set form** - The shortest syntax `{ data }` is best used when we have nothing to say about "meta", and don't want anything from it: we don't even mention it. It's our everyday short "set form".

- **Section form** - Then, we have a pretty nice `# meta { data }` syntax called "section form" because it looks like the infamous offspring of a Markdown section and a C function.

- **Line form** - The `# meta : data.` syntax is a "line form" designed for textual one-liners, bullet lists, etc. A comma `,` can also be used as terminator instead of a period `.` without changing the meaning of the code.

- **Block form** - Finally we have the emblematic `[ meta | data ]` "block form", for situations of symmetry, situations where there's just a lot of meta, or, on the contrary, for lightweight inline tagging.



## Collection nests

✘ Nesting collections lets us do what sets alone can't: thanks to collection nests, a function can correctly associate the call arguments with its own parameters.

```
{ < 2 }
{ n { < 2 } }
{ n { < 2 } } false
```

For example, in the factorial mockup below, we want to test whether `n < 2` or not. We're doing:
- Put the operator `<` and its right-hand operand `2` in a collection A `{ < 2 }`.
- Put that collection A and the left-hand operand `n` in a collection B `{ n { < 2 } }`.
- Put that collection B where we want the boolean result to appear.



## Fallthrough parameter/argument associations

Generally speaking, the fallthrough format is:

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

In such a case, the `function` will gather its arguments one at a time, in order. That `function-argument-1` is the same function with its first parameter paired with its first argument.

```
{
    {
        {
            function-args-1
            argument-2
        }
        argument-3
    }
    argument-4
}

{
    {
        function-args-1-2
        argument-3
    }
    argument-4
}

{
    function-args-1-2-3
    argument-4
}

function-args-1-2-3-4

call-return-values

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

A virtual filesystem-in-a-file mockup:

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

## Perspective: `x = "x"`

There are only 2 types: atom, or collection.

An atom can be a string or a number but in both cases, the atom is the expression of one possible value encoded in a byte array.

There's no other syntactic element or construct that would represent an identifier, possibly naming a variable or a class, for example.

No, here in BouillonCode, everything is a string. We just don't need double-quotes around an atom if it does not contain any whitespace character. But with or without double-quotes, every atomic thing is a string (that can sometimes be interpreted as a number).

So there's no namespace to speak of. Instead, it's very close to string-rewriting systems: when an atom is emitted, if it matches an entry in the universe, the atom is transparently replaced with its definition, and a new search is performed, until the value is stable.




