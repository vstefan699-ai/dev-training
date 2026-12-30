# Learning Log

## 2026-12-11  -- Session 1: Terminal Basics
- The terminal is a text version of File Explorer. You are always standing in one folder (current working directory)
- pwd shows where you currently are (always the full path)
- ls lists what is in the folder you are in
- cd folder moves into a folder, cd .. goes one folder up (with a space!)
- cd ~ takes you to your main (home) folder: C:\Users\vstef
- . means "this folder", .. means "one folder up"
- Absolute path is the full address, works from anywhere: C:\Users\vstef\OneDrive\Desktop
- Relative path is directions starting from where you are: OneDrive\Desktop
- Paths are read left to right, one step per \
- you can do 3 steps in 1 command like cd ..\OneDrive\Desktop (from dev-training)
- mkdir name makes a folder
- New-Item name makes a file (touch doesn't work in PowerShell, it's for Mac/Linux)
- code . opens VS Code in the current folder
- cls clears the screen, Tab finishes names for you, Up arrow brings back old commands
- Errors:
  > "Cannot find path" = you're probably standing somewhere unexpected, check pwd
  > "not recognized as the name of a cmdlet" = typo in the command (gti, cd~)
- Spaces matter: cd ~ works, cd~ doesn't
- Windows ignores capital letters in file names, Linux servers don't (can break apps when deployed)
- Keep code outside OneDrive, syncing thousands of files (node_modules) causes problems

## 2026-12-11  -- Session 2: Git
- Git is a logbook on your PC (offline). GitHub is an online copy
- Change goes through 4 places in order
  1. Working Directory (workbench, your files)
  2. Staging Area (parts tray, checked before sign-off) - git add
  3. Local Repository (signed job card in the logbook) - git commit
  4. Remote (GitHub) (copy at head office) - git push
- git init turns a folder into a repo (creates hidden .git folder)
- git status shows what changed:
  > untracked = brand new file, Git has never seen it
  > modified = existing tracked file that was edited
- adding something successful doesn't give an output, you need to run git status to see what changed (silence = success)
- git commit -m "Add ..." saves a snapshot locally. Start messages with an action word, describe that specific change
- commit only saves on the PC. Nothing goes to GitHub until git push
- git log --oneline lists commits, newest on top
- git diff shows what changed line by line: + green = added, - red = removed. Press q to quit
- origin = nickname for your GitHub repo address (saved contact name)
- git remote add origin URL saves the address, git push -u origin main sends commits (-u links them so next time just git push)
- git branch -m main renames the branch (GitHub uses main, not master)
- git config --global sets name, email (private noreply email) and default branch
- Never amend/change commits that are already pushed, it rewrites shared history

## 2026-12-28  -- Session 3: How JS runs, variables and data types
- JavaScript runs in the browser (Chrome's V8 engine) and in Node.js (the same engine outside the browser)
- const = box you can't refill (use by default), let = box you can refill, var = old way, avoid
- 4 types of values
1. string - text, always in quotes
2. number - any number, no quotes
3. boolean - true or false
4. undefined - no value given, box exists but nothing has been added
- null = nothing on purpose (someone deliberately put "nothing" in the box)
- typeof tells you the type of a value. typeof null gives "object" (old JavaScript bug)
- coercion - JavaScript quietly converts types:
  > + joins text if either side is a string: "5" + 5 = "55"
  > - * / only do maths, so strings become numbers: "5" - 5 = 0, "5" * 2 = 10
  > true becomes 1, false becomes 0: true + 1 = 2
  > runs left to right, one step at a time: "10" + 5 - 5 = "105" - 5 = 100
  > Convert on purpose instead: Number("5") + 5 = 10

- reading errors
> file and line number (variables.js:21:7 = line 21, column 7, Ctrl+G jumps to a line)
> line of code pointing with ^
> ErrorType: message (most important line)
> lines starting with at... (skip lines with node:internal)
- TypeError: Assignment to constant variable = tried to refill a const
- SyntaxError: Identifier has already been declared = made two boxes with the same name
- SyntaxError = nothing runs at all. Runtime error (TypeError) = lines before it run, then it crashes

## 2026-12-29  -- Session 4: strings and numbers
-> Strings
- methods are tools used on a value with a dot >>> total.toFixed(2)
                                               >>> name.toUpperCase()
- () means run the method now
- strings can't be changed, even if you .toUpperCase, the original stays the same. Methods give back a new string
- counting starts at 0, name[0] is the first character
- .length includes spaces
- .trim() removes spaces from the start and end
- .includes("NC") gives true or false if text is there
- .replace("NC", "GP") gives back a new string with the change
- .slice(0, 3) keeps from 0 up to but not including 3
- .slice(-5) keeps the last 5. - counts from the back
- Template literals: backticks `` and ${}. ${} is worked out first (variable, method or maths)
- console.log("a", "b") puts a space between items. Use one template literal when spacing matters

-> Numbers
- % is the remainder (17 bolts in boxes of 5 = 3 boxes, 2 left over)
- % 2 checks even(0) or odd(1)
- .toFixed(2) gives 2 decimal places and gives back a string. Do the maths first, .toFixed() last
- Math.round rounds to the nearest whole number
- Number("abc") gives NaN (Not a Number). typeof NaN is "number"
- 15% as a number is 0.15. So adding VAT will be subtotal * (1 + vatRate)

-> Good habits
- Clear variable names: vatRate = 0.15, not vat = 1.15
- Keep data clean: "Stefan", not "Stefan " (add spaces when combining)
- Use MDN docs when stuck on a method

## 2026-12-30  -- Session 5: arrays
> Basics
- Array is an ordered list in a box [" ", " ", " "]
- Index start at 0
- Unexisting position gives undefined
- .length counts items
- To get last item -> arr[arr.length - 1]
- Node prints the arrays with the brackets and qoutes

> Changing arrays(they are mutable)
- .push(x) adds to end
- .pop() removes last item and gives you the last item
- .shift() removes the first item and gives it to you
- arr[1] = "new" replace item in that position
- const arrray can still be changed inside, the name it what you can't change

- .indexOf(x) gives the position, or -1 if not found
- .join(" | ") glues items into 1 string
- .includes(x) gives true or false
- .slice() always gives back an array
- typeof [] gives "object". Use Array.isArray(x) to check for an array