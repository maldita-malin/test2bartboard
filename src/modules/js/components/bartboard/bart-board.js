/**
 * The bart-board web component module.
 *
 * @author Malin Westring <mawe1337@protonmail.com>
 * @version 2.1.2
 */

// Define template.
const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      background:#002418;
      font-size: 1.2em;
      color:white;
      width:500px;
      height:200px;
      padding:10px;
      border:6px solid #9b3b00;
      border-bottom:12px solid #9b3b00;
      overflow:hidden;
      margin:10px;
      float:left;
      border-radius: 3px;
    }
    p {
      margin: 0;
      padding: 0;
    }
  </style>

  <p part="text"></p>
`;

/**
 * Represents a bart-board element.
 */
export class BartBoard extends HTMLElement {
  #textElement;
  #timeoutID;
  #letterIndex = 0;
  #text = "No me voy a enamorar locamente en 3 semanas.";
  #speed = 50;

  constructor() {
    super();
    this.attachShadow({ mode: "open" })
      .append(template.content.cloneNode(true));
    this.#textElement = this.shadowRoot.querySelector("p");

    this.addEventListener("mousedown", () => this.#writeLetter());
    this.addEventListener("mouseup", () => this.stopWriting());
    this.addEventListener("mouseleave", () => this.stopWriting());
  }

  static get observedAttributes() {
    return ["text", "speed"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "text" && oldValue !== newValue) {
      this.#text = newValue;
    } else if (name === "speed" && oldValue !== newValue) {
      this.#speed = Number.parseInt(newValue);
    }
  }

  disconnectedCallback() {
    this.stopWriting();
  }

  stopWriting() {
    globalThis.clearTimeout(this.#timeoutID);
    return this;
  }

  clear() {
    this.#textElement.textContent = "";
    this.#letterIndex = 0;
    return this;
  }

  #writeLetter() {
    this.#timeoutID = globalThis.setTimeout(() => {
      if (this.#textElement.offsetHeight >= this.offsetHeight) {
        this.dispatchEvent(new globalThis.CustomEvent("filled"));
        this.stopWriting();
      } else {
        this.#textElement.textContent += this.#text.charAt(this.#letterIndex++);
        if (this.#letterIndex >= this.#text.length) {
          this.#textElement.textContent += " ";
          this.#letterIndex = 0;
        }
      }
      this.#writeLetter();
    }, this.#speed);
  }
}

// Register the custom element
customElements.define("bart-board", BartBoard);
