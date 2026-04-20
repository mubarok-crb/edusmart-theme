// EdUSmART Theme JavaScript - Extracted
// Author: Basri Matindas

// Dark Mode Toggle
var darkMode;
if (localStorage.getItem("dark-mode")) {
	darkMode = localStorage.getItem("dark-mode");
} else {
	darkMode = "light";
}

localStorage.setItem("dark-mode", darkMode);

if (localStorage.getItem("dark-mode") === "dark") {
	$("body").addClass("dark");
	$(".dark-button").hide();
	$(".light-button").show();
}

$(".dark-button").on("click", function () {
	$(".dark-button").hide();
	$(".light-button").show();
	$("body").addClass("dark");
	localStorage.setItem("dark-mode", "dark");
});

$(".light-button").on("click", function () {
	$(".light-button").hide();
	$(".dark-button").show();
	$("body").removeClass("dark");
	localStorage.setItem("dark-mode", "light");
});

// Mobile Menu
$(function () {
	$(".social-top").clone().appendTo(".socialmobile");
});

// Navigation
(function () {
	"use strict";

	var LinkList = document.querySelectorAll(".LinkList > ul > li"),
		LinkLength = LinkList.length,
		i = 0;

	for (; i < LinkLength; i++) {
		var item = LinkList[i],
			itemText = item.textContent,
			itemFirstChar = itemText.charAt(0);

		if ("_" !== itemFirstChar) {
			var nextItem = LinkList[i + 1],
				nextItemText = nextItem.textContent,
				nextItemFirstChar = nextItemText.charAt(0);

			if ("_" === nextItemFirstChar) {
				var parent = item.parentNode;
				parent.appendChild(document.createElement("ul"));
			}
		}

		if ("_" === itemFirstChar) {
			item.textContent = itemText.replace("_", "");
			item.parentNode.appendChild(item.parentNode.querySelector(".sub-menu"));
		}
	}

	for (i = 0; i < LinkLength; i++) {
		item = LinkList[i];
		itemText = item.textContent;
		itemFirstChar = itemText.charAt(0);

		if ("_" !== itemFirstChar) {
			nextItem = LinkList[i + 1];
			nextItemText = nextItem.textContent;
			nextItemFirstChar = nextItemText.charAt(0);

			if ("_" === nextItemFirstChar) {
				item.querySelector("li").classList.add("has-sub");
			}
		}

		if ("_" === itemFirstChar) {
			item.textContent = itemText.replace("_", "");
			item.parentNode.appendChild(item.parentNode.querySelector(".sub-menu2"));
		}
	}

	document.querySelectorAll("#main-menu ul li ul").forEach(function () {
		this.classList.add("show-menu");
	});

	document.querySelectorAll("#main-menu .widget").forEach(function () {
		this.classList.add("show-menu");
	});
})();

// Slide Menu Toggle
var overlay = document.querySelector(".overlay"),
	menu = document.querySelector(".menu");

function toggleMenu() {
	overlay.classList.toggle("active");
	menu.classList.toggle("active");
}

document
	.querySelector(".slide-menu-toggle")
	.addEventListener("click", function (e) {
		if (document.querySelector("body").classList.contains("nav-active")) {
			e.preventDefault();
			document.querySelector(".slide-menu-toggle").show();
		}
	});

// Mobile Submenu
document
	.querySelectorAll(".mobile-menu ul li .submenu-toggle")
	.forEach(function () {
		this.addEventListener("click", function (e) {
			var parent = this.parentNode;
			if (parent.classList.contains("has-sub")) {
				e.preventDefault();
				parent.clientHeight > 0
					? parent.querySelector("> .m-sub").slideDown(170)
					: parent.querySelector("> .m-sub").slideUp(170);
			}
		});
	});

// Remove Unused classes
document.querySelectorAll(".m-sub").forEach(function () {
	this.classList.remove("show-menu");
});

// Sidebar Submenu
document.querySelectorAll(".sidebar-dropdown > a").forEach(function () {
	var offset = typeof this.offset !== "undefined" ? this.offset() : null;
	if (offset) {
		$(this).next(".sidebar-submenu").slideDown();
	}
});

// Back to Top
var verticalOffset;
function scrollToTop() {
	verticalOffset = typeof verticalOffset !== "undefined" ? verticalOffset : 0;
	var element = $("html, body");
	var offset = element.offset();
	var offsetTop = offset.top;

	$("html, body").animate(
		{
			scrollTop: offsetTop,
		},
		600,
		"linear",
	);
}

$(function () {
	$(document).on("scroll", function () {
		if ($(window).scrollTop() > 100) {
			$(".backtop").removeClass("show");
		} else {
			$(".backtop").addClass("show");
		}
	});

	$(".backtop").on("click", scrollToTop);
});

// Sticky Header
$(document).scroll(function () {
	var scrollTop = $(document).scrollTop();
	if (scrollTop > 70) {
		$(".header-wrapper").addClass("sticky");
	} else {
		$(".header-wrapper").removeClass("sticky");
	}
});

// Mobile Menu Links
document.querySelectorAll(".mobile-menu ul > li a").forEach(function () {
	this.addEventListener("click", function () {
		this.parentNode.classList.toggle("nav-active");
	});
});

// Images and Constants
var no_image =
		"data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8VAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k=",
	imglazy = "data:image/png;base64,R0lGODlhAQABAAAAACw=",
	month_format = [
		,
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	],
	widthZise = "363",
	heightZise = "272";

// Lazy Load Config
window.lazySizesConfig = window.lazySizesConfig || {};
window.lazySizesConfig.rias = window.lazySizesConfig.rias || {
	prefix: "",
	absUrl: true,
};
window.lazySizesConfig.expand = 9;
