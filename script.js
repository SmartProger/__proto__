"use strict";

const DomElement = function (selector, width, height, bg, fontSize) {
  this.selector = selector;
  this.width = width;
  this.height = height;
  this.bg = bg;
  this.fontSize = fontSize;
  this.createEl = function () {
    let newEl;
    if (this.selector.startsWith(".")) {
      newEl = document.createElement("div");
      newEl.classList.add(selector.slice(1));
      document.body.append(newEl);
    } else if (this.selector.startsWith("#")) {
      newEl = document.createElement("p");
      newEl.id = this.selector.slice(1);
      document.body.append(newEl);
    }

    newEl.textContent = "Текст из конструктора";
    newEl.style.cssText = `
		width: ${this.width};
		height: ${this.height};
		background-color: ${this.bg};
		font-size: ${this.fontSize}`;
  };
};

const redDiv = new DomElement(".main", "300px", "50px", "red", "14px");
redDiv.createEl();

const blueParagraph = new DomElement("#main", "600px", "100px", "blue", "28px");
blueParagraph.createEl();

console.log(redDiv);
console.log(blueParagraph);
