# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Contact form

The contact form sends two emails through EmailJS: an inquiry with the submitted details to `uniflowofficial@gmail.com`, and an acknowledgement to the user's submitted email address. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_ADMIN_TEMPLATE_ID`, `VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env` and in the production environment.

Create two EmailJS templates using the HTML in `emailjs-templates/admin-notification.html` and `emailjs-templates/user-auto-reply.html` as their content. For the admin template, set **To Email** to `uniflowofficial@gmail.com` and **Reply To** to `{{email}}`. For the auto-reply template, set **To Email** to `{{email}}`. Both templates use `name`, `email`, `phone`, `service`, `city`, `business`, `instagram`, and `message`. Put each template's ID in the matching environment variable.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
