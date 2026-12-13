# Both fixes compile

A compiler message can help someone clear an error and still teach them to write the wrong program.

Here’s a small test for anyone designing diagnostics, coding tutors or automated fixes.

> $dream We’re writing error messages for new Rust programmers. What separates a message that explains a rule from one that helps someone make the right edit? Give me a case I can run.

## Try it before reading the answer

Print `go` on the first line and `go!` on the second. Keep the two print statements. Move one line.

Save this as `example.rs` and run `rustc example.rs`.

```rust
fn main() {
    let mut s = String::from("go");
    let old = &s;
    s.push('!');
    println!("{old}");
    println!("{s}");
}
```

Rust reports [E0502](https://doc.rust-lang.org/error_codes/E0502.html). It marks the borrow, the change to the string and the later use of the borrow.

Which line do you move?

<details>
<summary>Compare the two repairs</summary>

**Move the borrow below the change.**

```rust
fn main() {
    let mut s = String::from("go");
    s.push('!');
    let old = &s;
    println!("{old}");
    println!("{s}");
}
```

This prints `go!` twice. The name `old` is a little lie. It refers to the string after the change.

**Move the first print above the change.**

```rust
fn main() {
    let mut s = String::from("go");
    let old = &s;
    println!("{old}");
    s.push('!');
    println!("{s}");
}
```

This prints `go`, then `go!`. Try each version with `rustc example.rs && ./example` on macOS or Linux.

The revealing mark in the original error is on the first print. That’s [where the program still needs the borrowed string](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html#mutable-references). It’s also the moment the programmer has to decide which version of the string they want to see.

</details>

## Which message helps?

Give people new to Rust the original program and the requested output. Randomly give each person one of these two messages we wrote for the trial. Hide the author. Keep the editor, hints and time limit the same.

**A**

> You can’t change `s` while `old` borrows it. Finish using `old` before calling `push`, or create `old` after the call.

**B**

> The first print still needs `old`, so `push` can’t change `s` yet. Should that print show the string before or after you add `!`?

A names both legal repairs. B points to the decision behind them.

Record the first edit, whether it builds and the exact output. Count attempts that stall. A fast build that prints the wrong thing is a failed repair.

Then change the assignment. Ask for the updated string twice. A reader who understands the choice can explain why moving the borrow now works. Someone who memorized the previous fix may repeat it.

**Choose the message that helps more people preserve the requested behavior on both tasks.** If the results are close, try fresh readers and a different example of the same rule. If you only ran the compiler, you’ve verified the trap. You still need readers to tell you which message helps.

[Back to Dream](../README.md)
