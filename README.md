# React Developer Hiring

A developer-hiring interface built with **React**, where developers can be browsed and added to a
hiring cart.

**Live demo:** https://developer-hiring-company.netlify.app

## What it does

- Loads developer records from `employer.json` into component state
- Browse developers and add them to a cart, which tracks the running selection
- Component-per-feature structure: Header, Developer, Employee, Cart

## Built with

React - Create React App

## Repository layout

| Path | Contents |
| --- | --- |
| `src/` | Application source: components and their stylesheets |
| `public/` | `employer.json` and static icons |
| `build/` | The compiled bundle that is currently deployed |

## About the source

This project was deployed to Netlify in 2021 by uploading a build, and the original project
folder was not kept. The contents of `src/` were recovered from the **source maps published
alongside that build**, so the component code and stylesheets are the original files as written.

The build configuration was not recovered - there is no `package.json` here. To run it locally,
create a fresh Create React App project and drop `src/` and `public/` into it.

## Note

Built in 2021 during the Programming Hero web development course.
