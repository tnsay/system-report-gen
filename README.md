# System Report Generator

## Description

This project is a Node.js script that collects basic system information and saves it to a text file. The output file name is configurable through environment variables using a `.env` file.

## How to Run

1. Install dependencies:

```bash
npm install
```

2. Run the script:

```bash
node system-report.js
```

## Async File Handling

I used the **async/await** style with the `fs/promises` module to write the report file. This approach makes asynchronous code easier to read and maintain than the callback style, while allowing errors to be handled cleanly using `try...catch`.