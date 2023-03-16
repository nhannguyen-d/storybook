import darken from 'polished/lib/color/darken'
import lighten from 'polished/lib/color/lighten'
import rgba from 'polished/lib/color/rgba'
import { createGlobalStyle } from 'styled-components'

import cssColor from '../variables/cssColor'
import reboot from './_reboot'

const css = {
  ...cssColor,
}

const GlobalStyle = createGlobalStyle`
  ${reboot}

  ::selection {
    background: ${lighten(0.2, rgba(css.color.primary, 0.3))};
  }

  *:focus::not(input, textarea):not(:hover) {
    outline: 2px solid ${darken(0.05, css.color.primary)};
    outline-style: revert;
  }

  html,
  body,
  #__next {
    height: 100%;
    font-family: 'Inter', sans-serif;
  }
  // spinner

  #cover-spin {
      position: fixed;
      width: 100%;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      background-color: rgba(255, 255, 255, 0.7);
      z-index: 9999999;
      display: none;

      &.show {
          display: block;
      }
  }

  @-webkit-keyframes spin {
      from {
          -webkit-transform: rotate(0deg);
      }
      to {
          -webkit-transform: rotate(360deg);
      }
  }

  @keyframes spin {
      from {
          transform: rotate(0deg);
      }
      to {
          transform: rotate(360deg);
      }
  }

  #cover-spin::after {
      content: "";
      display: block;
      position: absolute;
      left: 48%;
      top: 40%;
      width: 40px;
      height: 40px;
      border-style: solid;
      border-color: ${css.color.primary};
      border-top-color: transparent;
      border-width: 4px;
      border-radius: 50%;
      -webkit-animation: spin 0.8s linear infinite;
      animation: spin 0.8s linear infinite;
  }
  /* Chrome, Safari, Edge, Opera */
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  input[type=number] {
    -moz-appearance: textfield;
  }

  .goTopTopWrapper {
  position: fixed;
  right: -100px;
  bottom: 30px;
  transition: right 0.5s;
  cursor: pointer;
  /* background-color:  css.color.primary; */
  font-size: 20px;
  padding: 10px;
}

.goTopTopTransition {
  right: 20px;
}

a{
  text-decoration: none !important;
}

  /* Background */
  .bgc-white {
    background-color: white
  }

  .bgc-purple-radient {
    background: linear-gradient(to right, #c33764, #1d2671);
  }

  .bgc-green-radient {
    background: linear-gradient(to left, #134e5e, #71b280);
  }

  .bgc-blue-radient {
    background: linear-gradient(to left, #3a7bd5, #3a6073);
  }

  .bgc-primary {
    background-color: #3b4765;
  }

  .bgc-eastern-blue {
    background-color: '#1ba2b9';
  }

  .bgc-fiord {
    background-color: '#3c4865';
  }

  .bgc-eucalyptus {
    background-color: '#29a645';
  }

  .bgc-governor-bay {
    background-color: '#362ebc';
  }

  .bgc-columbia-blue {
    background-color: #cfd4e3;
  }

  /* Spacing */
  /* Margin top */
  .spacing-mt-0 {
    margin-top: 0;
  }

  .spacing-mt-1 {
    margin-top: .25rem;
  }

  .spacing-mt-2 {
    margin-top: .5rem;
  }

  .spacing-mt-3 {
    margin-top: 1rem;
  }

  .spacing-mt-4 {
    margin-top: 1.5rem;
  }

.container,
.container-fluid,
.container-sm,
.container-md,
.container-lg,
.container-xl {
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  margin-right: auto;
  margin-left: auto;
}

@media (min-width: 576px) {
  .container, .container-sm {
    max-width: 540px;
  }
}

@media (min-width: 768px) {
  .container, .container-sm, .container-md {
    max-width: 720px;
  }
}

@media (min-width: 992px) {
  .container, .container-sm, .container-md, .container-lg {
    max-width: 960px;
  }
}

@media (min-width: 1200px) {
  .container, .container-sm, .container-md, .container-lg, .container-xl {
    max-width: 1140px;
  }
}

  /* Spacing */
  /* Margin top */
  .mt-0 {
    margin-top: 0;
  }

  .mt-1 {
    margin-top: .25rem;
  }

  .mt-2 {
    margin-top: .5rem;
  }

  .mt-3 {
    margin-top: 1rem;
  }

  .mt-4 {
    margin-bottom: 1.5rem;
  }

  /* Margin bottom */
  .spacing-mb-0 {
    margin-bottom: 0;
  }

  .spacing-mb-1 {
    margin-bottom: .25rem;
  }

  .spacing-mb-2 {
    margin-bottom: .5rem;
  }

  .spacing-mb-3 {
    margin-bottom: 1rem;
  }

  .spacing-mb-4 {
    margin-bottom: 1.5rem;
  }

  /* Margin Y */
  .my-0,
  .spacing-my-0 {
    margin-top: 0;
    margin-bottom: 0;
  }

  .my-1,
  .spacing-my-1 {
    margin-top: .25rem;
    margin-bottom: .25rem
  }

  .my-2,
  .spacing-my-2 {
    margin-top: .5rem;
    margin-bottom: .5rem;
  }

  .my-3,
  .spacing-my-3 {
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .my-4,
  .spacing-my-4 {
    margin-top: 1.5rem;
    margin-bottom: 1.5rem;
  }

  /* Margin X */
  .mx-0,
  .spacing-mx-0 {
    margin-left: 0;
    margin-right: 0;
  }

  .mx-1,
  .spacing-mx-1 {
    margin-left: .25rem;
    margin-right: .25rem
  }

  .mx-2,
  .spacing-mx-2 {
    margin-left: .5rem;
    margin-right: .5rem;
  }

  .mx-3,
  .spacing-mx-3 {
    margin-left: 1rem;
    margin-right: 1rem;
  }

  .mx-4,
  .spacing-mx-4 {
    margin-left: 1.5rem;
    margin-right: 1.5rem;
  }

  /* Padding top */
  .spacing-pt-0 {
    padding-top: 0;
  }

  .spacing-pt-1 {
    padding-top: .25rem;
  }

  .spacing-pt-2 {
    padding-top: .5rem;
  }

  .spacing-pt-3 {
    padding-top: 1rem;
  }

  .spacing-pt-4 {
    padding-top: 1.5rem;
  }

  .pt-0 {
    padding-top: 0;
  }

  .pt-1 {
    padding-top: .25rem;
  }

  .pt-2 {
    padding-top: .5rem;
  }

  .pt-3 {
    padding-top: 1rem;
  }

  .pt-4 {
    padding-top: 1.5rem;
  }

  /* Padding bottom */
  .spacing-pb-0 {
    padding-bottom: 0;
  }

  .spacing-pb-1 {
    padding-bottom: .25rem;
  }

  .spacing-pb-2 {
    padding-bottom: .5rem;
  }

  .spacing-pb-3 {
    padding-bottom: 1rem;
  }

  .spacing-pb-4 {
    padding-bottom: 1.5rem;
  }

  .pb-0 {
    padding-bottom: 0;
  }

  .pb-1 {
    padding-bottom: .25rem;
  }

  .pb-2 {
    padding-bottom: .5rem;
  }

  .pb-3 {
    padding-bottom: 1rem;
  }

  .pb-4 {
    padding-bottom: 1.5rem;
  }

  /* Padding Y */
  .py-0,
  .spacing-py-0 {
    padding-top: 0;
    padding-bottom: 0;
  }

  .py-1,
  .spacing-py-1 {
    padding-top: .25rem;
    padding-bottom: .25rem
  }

  .py-2,
  .spacing-py-2 {
    padding-top: .5rem;
    padding-bottom: .5rem;
  }

  .py-3,
  .spacing-py-3 {
    padding-top: 1rem;
    padding-bottom: 1rem;
  }

  .py-4,
  .spacing-py-4 {
    padding-top: 1.5rem;
    padding-bottom: 1.5rem;
  }

  /* Padding X */
  .px-0,
  .spacing-px-0 {
    padding-left: 0;
    padding-right: 0;
  }

  .px-1,
  .spacing-px-1 {
    padding-left: .25rem;
    padding-right: .25rem;
  }

  .px-2,
  .spacing-px-2 {
    padding-left: .5rem;
    padding-right: .5rem;
  }

  .px-3,
  .spacing-px-3 {
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .px-4,
  .spacing-px-4 {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }

  /* Font weight */
  .text-100 {
    font-weight: 100;
  }

  .text-200 {
    font-weight: 200;
  }

  .text-300 {
    font-weight: 300;
  }

  .text-400 {
    font-weight: 400;
  }

  .text-500 {
    font-weight: 500;
  }

  .text-600 {
    font-weight: 600;
  }

  .text-700 {
    font-weight: 700;
  }

  .text-800 {
    font-weight: 800;
  }

  .text-900 {
    font-weight: 900;
  }

  /* Text transform */
  .text-uppercase {
    text-transform: uppercase;
  }

  .text-capitalize {
    text-transform: capitalize;
  }

  .text-italic {
    font-style: italic;
  }

  .text-lowercase {
    text-transform: lowercase;
  }

  /* Text align */
  .text-left {
    text-align: left;
  }

  .text-center {
    text-align: center;
  }

  .text-right {
    text-align: right;
  }

  .text-justify {
    text-align: justify;
  }

  .text-white {
    color: white;
  }

  .text-primary {
    color: #3b4765;
  }

  /* Font size */
  .text-16x24 {
    font-size: 1rem;
    line-height: 24px;
  }

  .text-20x30 {
    font-size: 20px;
    line-height: 30px;
  }

  ul {
    /*
      Do not add !important to common tag.
      Should adjust style at specific component
     */
    list-style: none;
  }

`

export default GlobalStyle
