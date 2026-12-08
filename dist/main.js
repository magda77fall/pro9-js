/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/render */ \"./src/modules/render.js\");\n/* harmony import */ var _modules_userService__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/userService */ \"./src/modules/userService.js\");\n/* harmony import */ var _modules_addUsers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/addUsers */ \"./src/modules/addUsers.js\");\n/* harmony import */ var _modules_removeUsers__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/removeUsers */ \"./src/modules/removeUsers.js\");\n/* harmony import */ var _modules_changePermission__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/changePermission */ \"./src/modules/changePermission.js\");\n/* harmony import */ var _modules_editUsers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/editUsers */ \"./src/modules/editUsers.js\");\n/* harmony import */ var _modules_filterUsers__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/filterUsers */ \"./src/modules/filterUsers.js\");\n/* harmony import */ var _modules_sortUsers__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/sortUsers */ \"./src/modules/sortUsers.js\");\n/* harmony import */ var _modules_searchUsers__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./modules/searchUsers */ \"./src/modules/searchUsers.js\");\n\n\n\n\n\n\n\n\n\n\nwindow.userService = new _modules_userService__WEBPACK_IMPORTED_MODULE_1__.UserService();\n\nuserService.getUsers().then((data) => {\n  (0,_modules_render__WEBPACK_IMPORTED_MODULE_0__.render)(data);\n});\n\n(0,_modules_addUsers__WEBPACK_IMPORTED_MODULE_2__.addUsers)();\n(0,_modules_removeUsers__WEBPACK_IMPORTED_MODULE_3__.removeUsers)();\n(0,_modules_changePermission__WEBPACK_IMPORTED_MODULE_4__.changePermission)();\n(0,_modules_editUsers__WEBPACK_IMPORTED_MODULE_5__.editUsers)();\n(0,_modules_filterUsers__WEBPACK_IMPORTED_MODULE_6__.filterUsers)();\n(0,_modules_sortUsers__WEBPACK_IMPORTED_MODULE_7__.sortUsers)();\n(0,_modules_searchUsers__WEBPACK_IMPORTED_MODULE_8__.searchUsers)();\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/addUsers.js"
/*!*********************************!*\
  !*** ./src/modules/addUsers.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addUsers: () => (/* binding */ addUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\n\nconst addUsers = () => {\n  const form = document.querySelector(\"form\");\n  const nameInput = form.querySelector(\"#form-name\");\n  const emailInput = form.querySelector(\"#form-email\");\n  const childrenInput = form.querySelector(\"#form-children\");\n\n  form.addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n\n    if (!form.dataset.method) {\n      if (!form.reportValidity()) return;\n      if (!nameInput.value.trim() || !emailInput.value.trim()) return;\n\n      const user = {\n        name: nameInput.value,\n        email: emailInput.value,\n        children: childrenInput.checked,\n        permission: false,\n      };\n\n      userService.addUser(user).then((createdUser) => {\n        if (!createdUser) return;\n\n        userService.getUsers().then((users) => {\n          (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n          form.reset();\n        });\n      });\n    }\n  });\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/addUsers.js?\n}");

/***/ },

/***/ "./src/modules/changePermission.js"
/*!*****************************************!*\
  !*** ./src/modules/changePermission.js ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   changePermission: () => (/* binding */ changePermission)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\n\nconst changePermission = () => {\n  const tbody = document.getElementById(\"table-body\");\n\n  tbody.addEventListener(\"click\", (event) => {\n    if (event.target.closest(\"input[type=checkbox]\")) {\n      const tr = event.target.closest(\"tr\");\n      const input = tr.querySelector(\"input[type=checkbox]\");\n      const id = tr.dataset.key;\n      userService.changeUser(id, { permission: input.checked }).then((updatedUser) => {\n        if (!updatedUser) return;\n\n        userService.getUsers().then((users) => {\n          (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n        });\n      });\n    }\n  });\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/changePermission.js?\n}");

/***/ },

/***/ "./src/modules/editUsers.js"
/*!**********************************!*\
  !*** ./src/modules/editUsers.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   editUsers: () => (/* binding */ editUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\n\nconst editUsers = () => {\n  const tbody = document.getElementById(\"table-body\");\n  const form = document.querySelector(\"form\");\n  const nameInput = form.querySelector(\"#form-name\");\n  const emailInput = form.querySelector(\"#form-email\");\n  const childrenInput = form.querySelector(\"#form-children\");\n\n  tbody.addEventListener(\"click\", (event) => {\n    if (event.target.closest(\".bts-edit\")) {\n      const tr = event.target.closest(\"tr\");\n      const id = tr.dataset.key;\n      userService.getUser(id).then((user) => {\n        if (!user) return;\n\n        nameInput.value = user.name;\n        emailInput.value = user.email;\n        childrenInput.checked = user.children;\n\n        form.dataset.method = id;\n      });\n    }\n  });\n\n  form.addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n\n    if (form.dataset.method) {\n      if (!form.reportValidity()) return;\n      if (!nameInput.value.trim() || !emailInput.value.trim()) return;\n\n      const id = form.dataset.method;\n      const user = {\n        name: nameInput.value,\n        email: emailInput.value,\n        children: childrenInput.checked,\n        permission: false,\n      };\n\n      userService.editUser(id, user).then((updatedUser) => {\n        if (!updatedUser) return;\n\n        userService.getUsers().then((users) => {\n          (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n          form.reset();\n          form.removeAttribute(\"data-method\");\n        });\n      });\n    }\n  });\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/editUsers.js?\n}");

/***/ },

/***/ "./src/modules/filterUsers.js"
/*!************************************!*\
  !*** ./src/modules/filterUsers.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   filterUsers: () => (/* binding */ filterUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\n\nconst filterUsers = () => {\n  const btsIsChildren = document.getElementById(\"bts-isChildren\");\n  const btsIsPermissions = document.getElementById(\"bts-isPermissions\");\n  const btsIsAll = document.getElementById(\"bts-isAll\");\n\n  btsIsChildren.addEventListener(\"click\", () => {\n    userService.filterUsers(\"children\").then((users) => {\n      (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n    });\n  });\n  btsIsPermissions.addEventListener(\"click\", () => {\n    userService.filterUsers(\"permission\").then((users) => {\n      (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n    });\n  });\n  btsIsAll.addEventListener(\"click\", () => {\n    userService.getUsers().then((users) => {\n      (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n    });\n  });\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/filterUsers.js?\n}");

/***/ },

/***/ "./src/modules/helpers.js"
/*!********************************!*\
  !*** ./src/modules/helpers.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   debounce: () => (/* binding */ debounce)\n/* harmony export */ });\nconst debounce = (foo, ms = 300) => {\n  let timer;\n\n  return (...args) => {\n    clearTimeout(timer);\n\n    timer = setTimeout(() => {\n      foo.apply(undefined, args);\n    }, ms);\n  };\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/helpers.js?\n}");

/***/ },

/***/ "./src/modules/removeUsers.js"
/*!************************************!*\
  !*** ./src/modules/removeUsers.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   removeUsers: () => (/* binding */ removeUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\n\nconst removeUsers = () => {\n  const tbody = document.getElementById(\"table-body\");\n\n  tbody.addEventListener(\"click\", (event) => {\n    if (event.target.closest(\".bts-remove\")) {\n      const tr = event.target.closest(\"tr\");\n      const id = tr.dataset.key;\n\n      userService.removeUser(id).then((removedUser) => {\n        if (!removedUser) return;\n\n        userService.getUsers().then((users) => {\n          (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n        });\n      });\n    }\n  });\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/removeUsers.js?\n}");

/***/ },

/***/ "./src/modules/render.js"
/*!*******************************!*\
  !*** ./src/modules/render.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\nconst render = (users) => {\n    if (!Array.isArray(users)) return;\n\n  const tbody = document.getElementById(\"table-body\");\n  tbody.innerHTML = \"\";\n\n  users.forEach((user) => {\n    tbody.insertAdjacentHTML(\n      \"beforeend\",\n      `<tr data-key=\"${user.id}\">\n                                <th scope=\"row\">${user.id}</th>\n                                <td>${user.name}</td>\n                                <td>${user.email}</td>\n                                <td>${user.children ? \"Есть\" : \"Нет\"}</td>\n                                <td>\n                                    <div class=\"form-check form-switch\">\n                                        <input class=\"form-check-input\" type=\"checkbox\" role=\"switch\"\n                                            id=\"form-children\" ${user.permission ? \"checked\" : \"\"}>\n                                    </div>\n                                </td>\n                                <td>\n                                    <div class=\"btn-group btn-group-sm\" role=\"group\" aria-label=\"Basic example\">\n                                        <button type=\"button\" class=\"btn btn-warning bts-edit\">\n                                            <i class=\"bi-pencil-square\"></i>\n                                        </button>\n                                        <button type=\"button\" class=\"btn btn-danger bts-remove\">\n                                            <i class=\"bi-person-x\"></i>\n                                        </button>\n                                    </div>\n                                </td>\n                            </tr>`,\n    );\n  });\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/render.js?\n}");

/***/ },

/***/ "./src/modules/searchUsers.js"
/*!************************************!*\
  !*** ./src/modules/searchUsers.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   searchUsers: () => (/* binding */ searchUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers */ \"./src/modules/helpers.js\");\n\n\n\nconst searchUsers = () => {\n  const input = document.getElementById(\"search-input\");\n\n  const debouncesearch = (0,_helpers__WEBPACK_IMPORTED_MODULE_1__.debounce)(() => {\n    userService.getSearchUsers(input.value).then((users) => {\n      (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n    });\n  }, 500);\n\n  input.addEventListener(\"input\", debouncesearch);\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/searchUsers.js?\n}");

/***/ },

/***/ "./src/modules/sortUsers.js"
/*!**********************************!*\
  !*** ./src/modules/sortUsers.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   sortUsers: () => (/* binding */ sortUsers)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\n\nconst sortUsers = () => {\n  const headerSortIsChildren = document.getElementById(\"sort-is-children\");\n\n  let isSort = false;\n\n  headerSortIsChildren.style.cursor = \"pointer\";\n\n  headerSortIsChildren.addEventListener(\"click\", () => {\n    userService\n      .getSortUsers({ name: \"children\", value: isSort ? \"asc\" : \"desc\" })\n      .then((users) => {\n        (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\n      });\n    isSort = !isSort;\n  });\n};\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/sortUsers.js?\n}");

/***/ },

/***/ "./src/modules/userService.js"
/*!************************************!*\
  !*** ./src/modules/userService.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   UserService: () => (/* binding */ UserService)\n/* harmony export */ });\nconst API_URL = \"http://localhost:4545\";\n\nconst setRequestErrorVisible = (visible) => {\n  const errorMessage = document.getElementById(\"request-error\");\n  if (errorMessage) errorMessage.hidden = !visible;\n};\n\nclass UserService {\n  async getData(url) {\n    try {\n      const response = await fetch(url);\n      if (!response.ok) throw new Error(`Request failed: ${response.status}`);\n\n      const data = await response.json();\n      setRequestErrorVisible(false);\n      return data;\n    } catch {\n      setRequestErrorVisible(true);\n      return null;\n    }\n  }\n\n  async sendData(url, options) {\n    try {\n      const response = await fetch(url, options);\n      if (!response.ok) throw new Error(`Request failed: ${response.status}`);\n\n      const body = await response.text();\n      const data = body ? JSON.parse(body) : true;\n      setRequestErrorVisible(false);\n      return data;\n    } catch {\n      setRequestErrorVisible(true);\n      return null;\n    }\n  }\n\n  getUsers() {\n    return this.getData(`${API_URL}/users`);\n  }\n\n  addUser(user) {\n    return this.sendData(`${API_URL}/users`, {\n      method: \"POST\",\n      headers: {\n        \"Content-Type\": \"application/json\",\n      },\n      body: JSON.stringify(user),\n    });\n  }\n\n  removeUser(id) {\n    return this.sendData(`${API_URL}/users/${id}`, {\n      method: \"DELETE\",\n    });\n  }\n\n  changeUser(id, data) {\n    return this.sendData(`${API_URL}/users/${id}`, {\n      method: \"PATCH\",\n      headers: {\n        \"Content-Type\": \"application/json\",\n      },\n      body: JSON.stringify(data),\n    });\n  }\n\n  getUser(id) {\n    return this.getData(`${API_URL}/users/${id}`);\n  }\n\n  editUser(id, user) {\n    return this.sendData(`${API_URL}/users/${id}`, {\n      method: \"PUT\",\n      headers: {\n        \"Content-Type\": \"application/json\",\n      },\n      body: JSON.stringify(user),\n    });\n  }\n\n  filterUsers(filterOption) {\n    return this.getData(`${API_URL}/users?${filterOption}=true`);\n  }\n\n  getSortUsers(sortOption) {\n    return this.getData(\n      `${API_URL}/users?_sort=${sortOption.name}&_order=${sortOption.value}`,\n    );\n  }\n\n  getSearchUsers(str) {\n    return this.getData(`${API_URL}/users?name_like=${encodeURIComponent(str)}`);\n  }\n}\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/userService.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;