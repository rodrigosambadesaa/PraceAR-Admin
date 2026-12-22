function obtenerElementoFormulario(id, tipo) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`No se encontró el elemento con id "${id}".`);
    }
    if (!(element instanceof tipo)) {
        throw new Error(`El elemento con id "${id}" no es del tipo esperado.`);
    }
    return element;
}

function obtenerInputsFormulario() {
    const login = obtenerElementoFormulario("login", HTMLInputElement);
    const password = obtenerElementoFormulario("password", HTMLInputElement);
    return { login, password };
}

function setStyles(selector, styles) {
    document.querySelectorAll(selector).forEach((element) => {
        Object.assign(element.style, styles);
    });
}

function inicializarAnimacionPanda() {
    let formElements;
    try {
        formElements = obtenerInputsFormulario();
    }
    catch {
        return;
    }
    const { login, password } = formElements;
    login.addEventListener("focus", () => {
        setStyles(".handl", {
            transform: "rotate(0deg)",
            bottom: "140px",
            left: "50px",
            height: "45px",
            width: "35px",
        });
        setStyles(".handr", {
            transform: "rotate(0deg)",
            bottom: "185px",
            left: "250px",
            height: "45px",
            width: "35px",
        });
        setStyles(".eyeball1", {
            top: "20px",
            left: "13px",
        });
        setStyles(".eyeball2", {
            top: "20px",
            left: "8px",
        });
    });
    password.addEventListener("focus", () => {
        setStyles(".eyeball1", {
            top: "10px",
            left: "10px",
        });
        setStyles(".eyeball2", {
            top: "10px",
            left: "10px",
        });
        setStyles(".handl", {
            transform: "rotate(-150deg)",
            bottom: "215px",
            left: "105px",
            height: "90px",
            width: "40px",
        });
        setStyles(".handr", {
            transform: "rotate(150deg)",
            bottom: "308px",
            left: "192px",
            height: "90px",
            width: "40px",
        });
    });
    const blurHandler = () => {
        window.setTimeout(() => {
            setStyles(".handl", {
                transform: "rotate(0deg)",
                bottom: "140px",
                left: "50px",
                height: "45px",
                width: "35px",
            });
            setStyles(".handr", {
                transform: "rotate(0deg)",
                bottom: "185px",
                left: "250px",
                height: "45px",
                width: "35px",
            });
            setStyles(".eyeball1, .eyeball2", {
                top: "15px",
                left: "10px",
            });
        }, 200);
    };
    login.addEventListener("blur", blurHandler);
    password.addEventListener("blur", blurHandler);
}

inicializarAnimacionPanda();
