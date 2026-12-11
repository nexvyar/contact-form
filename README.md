# Frontend Mentor - Contact Form Solution

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- Complete the form and receive a success message after submission.
- Receive validation messages when required fields are empty or the email address is invalid.
- Complete the form using only a keyboard.
- Have form inputs, error messages, and success messages announced by screen readers.
- View a responsive layout on different screen sizes.
- See hover and focus states for interactive elements.

### Screenshot

![Contact Form Screenshot](./screenshot.jpg)

### Links
- Live Site URL: [Live Demo](https://nexvyar.github.io/contact-form/)

## My process

### Built with

- Semantic HTML5
- CSS custom properties
- CSS Grid
- Flexbox
- Mobile-first workflow
- JavaScript (DOM manipulation and event delegation)
- Native HTML form validation
- HTML Dialog API

### What I learned

This project improved my understanding of form validation, event handling, and accessibility. Learned how to use `checkValidity()` to validate form inputs, `aria-invalid` to communicate validation states, and `aria-describedby` to associate error messages with inputs.

Also explored the HTML Dialog API using `showModal()` to display a success message without creating a custom modal system.

### Continued development

- Improve accessibility and screen reader support.
- Develop a better understanding of native browser validation.
- Explore advanced JavaScript form handling.
- Improve keyboard navigation and focus management.
- Write cleaner and more reusable validation functions.

### Useful resources

- [MDN - Constraint Validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) - Helped me understand native form validation.
- [MDN - HTMLInputElement.checkValidity()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/checkValidity) - Explained how to check whether form inputs meet validation requirements.
- [MDN - HTML Dialog Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog) - Helped me understand native dialogs and modal interactions.
- [MDN - ARIA: aria-invalid](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid) - Helped me understand how to communicate invalid input states.
- [MDN - Event Delegation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) - Helped me understand event bubbling and handling events on parent elements.

### AI Collaboration

Used ChatGPT to debug JavaScript validation logic, understand native HTML form features, and improve accessibility. Explored different approaches to displaying success messages and positioning dialog elements. AI guidance helped clarify concepts while encouraging independent problem-solving and experimentation.

## Author

- GitHub - [@nexvyar](https://github.com/nexvyar)
- Frontend Mentor - [@nexvyar](https://www.frontendmentor.io/profile/nexvyar)

## Acknowledgments

Thanks to Frontend Mentor for providing the challenge and design resources. Also thanks to ChatGPT for helping clarify JavaScript, HTML, CSS, and accessibility concepts throughout development.