# George Sabu – Portfolio

A one-page portfolio site in plain HTML, CSS and JavaScript. There is no build step and no dependencies.

| File | What it holds |
|---|---|
| `index.html` | Page content: hero, about, skills, experience, projects, contact |
| `styles.css` | Styles, including light and dark themes |
| `script.js` | Project list, theme toggle, mobile menu |

## Adding a project

Open `script.js` and edit the `projects` list at the top. Replace a placeholder entry, for example:

```js
{
  placeholder: false,
  title: 'OrderFlow – Order & Inventory API',
  description: 'Spring Boot REST API for orders and inventory with JPA, validation, tests and Docker.',
  tags: ['Java 21', 'Spring Boot', 'JPA', 'Docker'],
  status: 'Live',
  github: 'https://github.com/georgesabu555/orderflow',
  demo: ''
}
```

Links must start with `https://`. A project without a demo link shows only the Source button.

## Publishing on GitHub Pages (free)

1. On GitHub, create a public repository named **`georgesabu555.github.io`**.
2. Upload `index.html`, `styles.css`, `script.js` and this README to it.
3. In the repository, open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then branch **main** and folder **/ (root)**.
4. After a minute or two the site is live at **https://georgesabu555.github.io**.

Then add that link to your LinkedIn (Featured section and Contact info), your Naukri profile and the top of your resume.

## Before publishing

- Keep work descriptions general. Don't add employer code, internal names, partner details or client data.
- The site shows no phone number or email on purpose. If you add a resume PDF, remember it will be public.
