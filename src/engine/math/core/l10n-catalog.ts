// Generado a partir del catálogo de la app Swift anterior. Ya no se regenera: este archivo es la fuente.
// Mensajes de MathKit que ve el estudiante (errores, correcciones), por idioma: clave = texto en español con los marcadores
// de Apple (%@, %lld, %1$@…); valor = traducción. Solo los idiomas de la interfaz de Aula (en español la clave es el
// texto, salvo las formas de plural y lo que el catálogo cambie).
// Para regenerarlo: extraer las claves de las llamadas `tr('…')` de src/engine/math y buscar cada una en el catálogo.

/** Una frase traducida o sus formas de plural («one», «other»…, como las variaciones de Apple). */
export type MathCatalogEntry = string | Readonly<Partial<Record<Intl.LDMLPluralRule, string>>>

/** Idiomas con catálogo propio (el español es el idioma base: sus claves ya son el texto). */
export type MathLanguage = "es" | "en" | "it"

export const MATH_MESSAGE_CATALOG: Readonly<Record<MathLanguage, Readonly<Record<string, MathCatalogEntry>>>> = {
  "es": {
    "Casi: revisa el redondeo; se pide con %lld decimales y hay que redondear solo al final de todos los cálculos.": {
      one: "Casi: revisa el redondeo; se pide con %lld decimal y hay que redondear solo al final de todos los cálculos.",
      other: "Casi: revisa el redondeo; se pide con %lld decimales y hay que redondear solo al final de todos los cálculos.",
    },
    "El valor es correcto, pero se pide redondeado a %lld decimales.": {
      one: "El valor es correcto, pero se pide redondeado a %lld decimal.",
      other: "El valor es correcto, pero se pide redondeado a %lld decimales.",
    },
    "Te faltan %lld soluciones.": {
      one: "Te falta %lld solución.",
      other: "Te faltan %lld soluciones.",
    },
  },
  "en": {
    "%@ solo está definido para números enteros":
      "%@ is only defined for integers",
    "%@(n, p, k), por ejemplo %@(10, 0.5, 3)":
      "%1$@(n, p, k), for example %2$@(10, 0.5, 3)",
    "%@(λ, k), por ejemplo %@(3, 2)":
      "%1$@(λ, k), for example %2$@(3, 2)",
    "(Corchete si el valor se incluye; paréntesis si no, o si es ∞ o hace cero un denominador.)":
      "(Bracket if the value is included; parenthesis if not, or if it's ∞ or makes a denominator zero.)",
    "0^0 es indeterminado":
      "0^0 is indeterminate",
    "Alguno de tus valores es una aproximación decimal: escribe los valores exactos (fracciones o radicales) o usa más cifras.":
      "Some of your values are decimal approximations: enter exact values (fractions or radicals) or use more digits.",
    "Algunos de tus valores no son solución: sustitúyelos en la ecuación original y revisa el dominio.":
      "Some of your values aren't solutions: substitute them into the original equation and check the domain.",
    "Cada desigualdad debe tener la variable de un lado y un número del otro (por ejemplo x < 3).":
      "Each inequality must have the variable on one side and a number on the other (for example, x < 3).",
    "Casi: los signos de tus soluciones están al revés.":
      "Almost: the signs in your solutions are flipped.",
    "Casi: revisa el redondeo; se pide con %lld decimales y hay que redondear solo al final de todos los cálculos.": {
      one: "Almost: check the rounding; it asks for %lld decimal place, and you should round only at the end of all calculations.",
      other: "Almost: check the rounding; it asks for %lld decimal places, and you should round only at the end of all calculations.",
    },
    "Casi: revisa el redondeo; se pide con 1 decimal y hay que redondear solo al final de todos los cálculos.":
      "Almost: check the rounding; it asks for 1 decimal place, and you should round only at the end of all calculations.",
    "Casi: revisa el signo de «%@» dentro de la expresión (aparece %@ donde debería haber -%@, o al revés).":
      "Almost: check the sign of \"%1$@\" in the expression (%2$@ appears where -%3$@ should be, or vice versa).",
    "Casi: revisa el signo de «%@» en tu ecuación.":
      "Almost: check the sign of \"%@\" in your equation.",
    "Casi: revisa el signo de «%@» y «%@» en tu ecuación.":
      "Almost: check the signs of \"%1$@\" and \"%2$@\" in your equation.",
    "Casi: revisa el signo de «%@», «%@» y «%@» en tu ecuación.":
      "Almost: check the signs of \"%1$@\", \"%2$@\" and \"%3$@\" in your equation.",
    "Casi: revisa la ortografía (%@).":
      "Almost: check the spelling (%@).",
    "Casi: sobra el signo menos; revisa el signo del resultado.":
      "Almost: you have an extra minus sign; check the sign of the result.",
    "Casi: te faltó el signo menos.":
      "Almost: you're missing the minus sign.",
    "Casi: tu expresión es la opuesta de la correcta; revisa un signo.":
      "Almost: your expression is the opposite of the correct one; check a sign.",
    "Cuidado con el signo: tu expresión coincide con la correcta solo cuando ésta es positiva (recuerda que √(x²) = |x|).":
      "Watch out for the sign: your expression matches the correct one only when it's positive (remember that √(x²) = |x|).",
    "Después de la lista de datos falta cerrar el paréntesis de «%@»":
      "After the data list, you still need to close the “%@” parenthesis",
    "El apóstrofo «'» no se usa en una expresión: para una derivada escribe solo la expresión (2x, no f'(x))":
      "The apostrophe \"'\" isn't used in an expression: for a derivative, type just the expression (2x, not f'(x))",
    "El arcocosecante solo existe para |x| ≥ 1":
      "The arcsecant only exists for |x| ≥ 1",
    "El arcocoseno solo existe para valores entre -1 y 1":
      "The arccosine only exists for values between -1 and 1",
    "El arcosecante solo existe para |x| ≥ 1":
      "The arccosecant only exists for |x| ≥ 1",
    "El arcoseno solo existe para valores entre -1 y 1":
      "The arcsine only exists for values between -1 and 1",
    "El ejercicio no tiene respuestas aceptadas.":
      "The exercise has no accepted answers.",
    "El extremo «%@» no es válido: %@.":
      "The endpoint \"%1$@\" isn't valid: %2$@.",
    "El factorial de %@ es demasiado grande":
      "The factorial of %@ is too big",
    "El factorial no está definido para números negativos":
      "The factorial isn't defined for negative numbers",
    "El factorial solo está definido para números enteros":
      "The factorial is only defined for whole numbers",
    "El infinito siempre va con paréntesis, nunca con corchete.":
      "Infinity always goes with parentheses, never with a bracket.",
    "El logaritmo solo existe para números positivos":
      "A logarithm is only defined for positive numbers",
    "El mínimo común múltiplo es demasiado grande":
      "The least common multiple is too large",
    "El nombre de variable «%@» no es válido: usa letras, números y guion bajo, sin empezar por número.":
      "The variable name \"%@\" is invalid: use letters, numbers, and underscores, and don't start with a number.",
    "El nombre «%@» está reservado (es una constante o un operador): elige otro nombre de variable.":
      "The name \"%@\" is reserved (it's a constant or an operator): choose another variable name.",
    "El número de decimales solo está definido para números enteros":
      "The number of decimal places is only defined for integers",
    "El número es demasiado grande":
      "The number is too large",
    "El número es demasiado grande para escribirlo así":
      "The number is too large to write it this way",
    "El número «%@» no es válido: %@.":
      "The number \"%1$@\" is invalid: %2$@.",
    "El rango de la variable «%@» es demasiado grande.":
      "The range of the variable \"%@\" is too large.",
    "El resultado de nCr es demasiado grande":
      "The nCr result is too large",
    "El resultado de nPr es demasiado grande":
      "The nPr result is too large",
    "El resultado es demasiado grande":
      "The result is too large",
    "El símbolo de grados «°» no está permitido aquí":
      "The degree symbol \"°\" isn't allowed here",
    "El valor es correcto, pero en notación científica la parte decimal debe estar entre 1 y 10 (por ejemplo %@e4).":
      "The value is correct, but in scientific notation the decimal part must be between 1 and 10 (for example %@e4).",
    "El valor es correcto, pero escríbelo como fracción (por ejemplo 3/4).":
      "The value is correct, but write it as a fraction (for example 3/4).",
    "El valor es correcto, pero escríbelo como fracción simplificada (por ejemplo 3/4).":
      "The value is correct, but write it as a simplified fraction (for example 3/4).",
    "El valor es correcto, pero escríbelo como número decimal (por ejemplo %@).":
      "The value is correct, but write it as a decimal number (for example %@).",
    "El valor es correcto, pero escríbelo como número entero.":
      "The value is correct, but write it as a whole number.",
    "El valor es correcto, pero escríbelo como número mixto (por ejemplo 1 3/4).":
      "The value is correct, but write it as a mixed number (for example 1 3/4).",
    "El valor es correcto, pero escríbelo como porcentaje, con el símbolo %.":
      "The value is correct, but write it as a percentage, with the % symbol.",
    "El valor es correcto, pero escríbelo en notación científica (por ejemplo %@e4 o %@×10^4).":
      "The value is correct, but write it in scientific notation (for example %1$@e4 or %2$@×10^4).",
    "El valor es correcto, pero falta simplificar la fracción.":
      "The value is correct, but the fraction still needs to be simplified.",
    "El valor es correcto, pero falta simplificar la fracción: %@/%@ = %@.":
      "The value is correct, but the fraction still needs to be simplified: %1$@/%2$@ = %3$@.",
    "El valor es correcto, pero se espera como decimal redondeado a %lld decimales: %@.":
      "The value is correct, but the expected answer is the decimal rounded to %1$lld decimal places: %2$@.",
    "El valor es correcto, pero se espera como decimal redondeado a 1 decimal: %@.":
      "The value is correct, but the expected answer is the decimal rounded to 1 decimal place: %@.",
    "El valor es correcto, pero se pide redondeado a %lld decimales.": {
      one: "The value is correct, but it needs to be rounded to %lld decimal place.",
      other: "The value is correct, but it needs to be rounded to %lld decimal places.",
    },
    "El valor es correcto, pero se pide redondeado a 1 decimal.":
      "The value is correct, but it asks for it rounded to 1 decimal place.",
    "El índice de la raíz no puede ser 0":
      "The index of the root can't be 0",
    "En %@ el área (probabilidad) debe estar entre 0 y 1, sin incluirlos":
      "In %@ the area (probability) must be between 0 and 1, exclusive",
    "En %@ la desviación típica σ debe ser un número positivo":
      "In %@ the standard deviation σ must be a positive number",
    "En este caso la expresión no está definida: la respuesta correcta es «indefinido» (DNE).":
      "In this case the expression isn't defined: the correct answer is “undefined” (DNE).",
    "En la binomial, k (número de éxitos) debe ser un número entero":
      "For the binomial, k (number of successes) must be an integer",
    "En la binomial, la probabilidad p debe estar entre 0 y 1":
      "For the binomial, the probability p must be between 0 and 1",
    "En la binomial, n (número de ensayos) debe ser un número entero":
      "For the binomial, n (number of trials) must be an integer",
    "En la binomial, n (número de ensayos) no puede ser negativo":
      "For the binomial, n (number of trials) can't be negative",
    "En la distribución de Poisson λ debe ser un número positivo":
      "For the Poisson distribution, λ must be a positive number",
    "En la restricción «%@»: %@":
      "In the constraint “%1$@”: %2$@",
    "En x = %@ debe ir corchete [ ].":
      "For x = %@, use brackets [ ].",
    "En x = %@ debe ir paréntesis ( ).":
      "For x = %@, use parentheses ( ).",
    "En zscore(x, μ, σ) la desviación típica σ debe ser positiva":
      "In zscore(x, μ, σ), the standard deviation σ must be positive",
    "Entendí %@ como %@; si querías %@ escribe %@":
      "I read %1$@ as %2$@; if you meant %3$@, type %4$@",
    "Entendí log(%@, %@) como el logaritmo en base %@ de %@; si querías el logaritmo de %@ en base %@, escribe log_%@(%@)":
      "I read log(%1$@, %2$@) as the logarithm of %4$@ to the base %3$@; if you wanted the logarithm of %5$@ to the base %6$@, write log_%7$@(%8$@)",
    "Es equivalente a la respuesta, pero todavía tiene letras: simplifícala hasta llegar a un número.":
      "It's equivalent to the answer, but it still has letters: simplify it until you get a number.",
    "Es equivalente, pero falta expandir: multiplica y reduce los términos semejantes.":
      "It's equivalent, but you still need to expand: multiply and combine like terms.",
    "Es equivalente, pero falta factorizar por completo.":
      "It's equivalent, but you still need to factor completely.",
    "Es equivalente, pero falta reducir la fracción a su mínima expresión.":
      "It's equivalent, but you still need to reduce the fraction to its simplest form.",
    "Es equivalente, pero falta simplificar.":
      "It's equivalent, but it still needs simplifying.",
    "Es equivalente, pero no puedes usar «%@» en esta respuesta.":
      "It's equivalent, but you can't use \"%@\" in this answer.",
    "Esa ecuación no es equivalente a la esperada: no tiene el mismo conjunto solución.":
      "That equation isn't equivalent to the expected one: it doesn't have the same solution set.",
    "Esa ecuación no tiene solución: sustituye tus valores en la ecuación original y revisa el dominio.":
      "That equation has no solution: substitute your values into the original equation and check the domain.",
    "Esa expresión no da un número real: %@.":
      "That expression doesn't give a real number: %@.",
    "Esa expresión sí está definida: revisa tu cálculo.":
      "That expression is defined: check your calculation.",
    "Esa palabra no admite subíndice":
      "That word can't have a subscript",
    "Esa potencia no es un número real (base negativa con exponente fraccionario)":
      "That power isn't a real number (negative base with a fractional exponent)",
    "Esas coordenadas son aproximaciones decimales de las correctas: escribe los valores exactos (fracciones, raíces como √2/2, π…).":
      "Those coordinates are decimal approximations of the correct ones: enter the exact values (fractions, roots like √2/2, π…).",
    "Escogiste justo los intervalos contrarios: revisa si buscabas donde la expresión es positiva (>) o negativa (<) y prueba un punto en cada intervalo.":
      "You picked exactly the opposite intervals: check whether you were looking for where the expression is positive (>) or negative (<), and test a point in each interval.",
    "Escribe al menos un valor, por ejemplo 2, -3.":
      "Enter at least one value, for example 2, -3.",
    "Escribe solo la expresión (sin ecuación): lo que va a la izquierda del «=» no es un nombre como y o f(x).":
      "Enter only the expression (not an equation): what goes to the left of the \"=\" isn't a name like y or f(x).",
    "Escribe solo la expresión, con un único signo «=» como máximo (por ejemplo f(x) = 2x+1).":
      "Enter only the expression, with at most a single \"=\" sign (for example f(x) = 2x+1).",
    "Escribe solo el número y la unidad (%@), sin más palabras.":
      "Write only the number and the unit (%@), with no other words.",
    "Escribe solo el número, sin unidades ni palabras detrás.":
      "Write only the number, without units or words after it.",
    "Escribe tu ecuación.":
      "Enter your equation.",
    "Escribe tu respuesta con letras o números.":
      "Enter your answer using letters or numbers.",
    "Escribe tu respuesta.":
      "Enter your answer.",
    "Escribe un solo punto, con el formato (x, y).":
      "Enter a single point, in (x, y) format.",
    "Escribe una expresión":
      "Enter an expression",
    "Eso es una desigualdad; aquí se espera una ecuación con «=»":
      "That's an inequality; an equation with \"=\" is expected here",
    "Estás a 1 de distancia de la respuesta: revisa el último paso (¿sumaste o restaste 1 de más?).":
      "You're 1 away from the answer: check the last step (did you add or subtract 1 by mistake?).",
    "Estás muy cerca: parece un problema de redondeo (redondea solo al final de todos los cálculos).":
      "You're very close: it looks like a rounding issue (only round at the very end of all calculations).",
    "Falta cerrar el subíndice":
      "Missing closing subscript",
    "Falta cerrar el valor absoluto con otra barra «|»":
      "Missing closing bar \"|\" to end the absolute value",
    "Falta cerrar un paréntesis":
      "Missing closing parenthesis",
    "Falta cerrar «}}» en la plantilla: «%@»":
      "Missing closing \"}}\" in the template: \"%@\"",
    "Falta el argumento de «%@»: por ejemplo %@":
      "Missing argument for \"%1$@\": for example %2$@",
    "Falta el argumento del logaritmo":
      "Missing argument for the logarithm",
    "Falta el argumento dentro de los paréntesis de «%@»":
      "Missing argument inside the parentheses of \"%@\"",
    "Falta el operador «*» antes de «%@»":
      "Missing \"*\" operator before \"%@\"",
    "Falta el signo «=» de la ecuación":
      "Missing \"=\" sign in the equation",
    "Falta el valor de la variable «%@»":
      "Missing value for variable \"%@\"",
    "Falta la coma entre los extremos del intervalo, por ejemplo (2, 5).":
      "Missing comma between the interval endpoints, for example (2, 5).",
    "Falta la expresión a la derecha del «=»":
      "Missing expression on the right of \"=\"",
    "Falta la expresión a la izquierda del «=»":
      "Missing expression on the left of \"=\"",
    "Falta la unidad (%@).":
      "Missing unit (%@).",
    "Falta la unidad.":
      "Missing the unit.",
    "Falta lo que va después del signo «=».":
      "Missing what comes after the “=” sign.",
    "Falta un número en uno de los extremos.":
      "Missing a number at one end.",
    "Falta un número o expresión antes de «%@»":
      "Missing a number or expression before “%@”",
    "Falta un operador antes de «%@»":
      "Missing an operator before “%@”",
    "Falta un operador antes de «%@»: escribe «%@» o usa paréntesis":
      "Missing an operator before “%1$@”: type “%2$@” or use parentheses",
    "Falta un operador antes de «%@»: escribe «*» entre los dos factores":
      "Missing an operator before “%@”: type “*” between the two factors",
    "Falta un operador antes de «%@»: para un subíndice escribe «%@»; para multiplicar, «%@»":
      "Missing an operator before “%1$@”: for a subscript, type “%2$@”; to multiply, type “%3$@”",
    "Falta una expresión junto al signo de comparación":
      "Missing an expression next to the comparison sign",
    "Faltan ideas clave: menciona al menos %lld.": {
      one: "Key ideas missing: mention at least %lld.",
      other: "Key ideas missing: mention at least %lld.",
    },
    "Fracción no válida":
      "Invalid fraction",
    "Hay demasiados valores: escribe solo las soluciones, separadas por comas.":
      "There are too many values: enter only the solutions, separated by commas.",
    "Hay un «=» donde no corresponde: aquí se espera solo una expresión":
      "There’s a “=” where it doesn’t belong: only an expression is expected here",
    "Hay un «{{ }}» vacío en la plantilla.":
      "There’s an empty “{{ }}” in the template.",
    "Hay una desigualdad («%@») donde no corresponde: aquí se espera solo una expresión":
      "There’s an inequality (“%@”) where it doesn’t belong: only an expression is expected here",
    "Incluiste algún intervalo que no cumple: prueba un punto de cada intervalo en la expresión original.":
      "You included an interval that doesn't hold: try one point from each interval in the original expression.",
    "La base del logaritmo debe ser positiva y distinta de 1":
      "The logarithm base must be positive and not equal to 1",
    "La base del logaritmo no es válida (%@)":
      "The logarithm base isn't valid (%@)",
    "La coordenada %@ está bien, pero la %@ no coincide.":
      "Coordinate %1$@ is correct, but %2$@ doesn't match.",
    "La coordenada %@ está bien, pero la %@ tiene el signo al revés.":
      "Coordinate %1$@ is correct, but %2$@ has the wrong sign.",
    "La coordenada %@ está bien.":
      "Coordinate %@ is correct.",
    "La coordenada %@ no coincide.":
      "Coordinate %@ doesn't match.",
    "La coordenada %@ tiene el signo al revés.":
      "Coordinate %@ has the wrong sign.",
    "La cosecante no está definida en ese ángulo":
      "The cosecant is undefined at that angle",
    "La cotangente no está definida en ese ángulo":
      "The cotangent is undefined at that angle",
    "La expresión es demasiado compleja o tiene demasiados niveles anidados":
      "The expression is too complex or has too many nested levels",
    "La expresión es demasiado larga (máximo %@ caracteres)":
      "The expression is too long (maximum %@ characters)",
    "La expresión es demasiado larga o complicada":
      "The expression is too long or complicated",
    "La expresión está incompleta: falta algo después de «%@»":
      "The expression is incomplete: something is missing after “%@”",
    "La expresión no puede empezar con «%@»":
      "The expression can’t start with “%@”",
    "La expresión tiene demasiados niveles anidados":
      "The expression has too many nested levels",
    "La operación no está definida":
      "The operation is undefined",
    "La plantilla usa «%@», pero esa variable no está definida (variables: %@).":
      "The template uses “%1$@”, but that variable isn't defined (variables: %2$@).",
    "La plantilla usa «%@», pero esa variable no está definida.":
      "The template uses “%@”, but that variable isn't defined.",
    "La raíz de un número negativo no es real":
      "The root of a negative number isn't real",
    "La raíz de índice par de un número negativo no es real":
      "The even root of a negative number isn't real",
    "La respuesta es demasiado larga.":
      "The answer is too long.",
    "La respuesta es demasiado larga: escríbela de forma más corta.":
      "The answer is too long: write it more briefly.",
    "La restricción está vacía":
      "The constraint is empty",
    "La secante no está definida en ese ángulo":
      "The secant is undefined at that angle",
    "La suma no está definida (∞ − ∞)":
      "The sum is undefined (∞ − ∞)",
    "La tangente no está definida en ese ángulo":
      "The tangent is undefined at that angle",
    "La unidad no corresponde: se esperaba una unidad de %@ (%@).":
      "The unit doesn't match: a unit of %1$@ (%2$@) was expected.",
    "La unidad no corresponde: se esperaba una unidad de %@.":
      "The unit doesn't match: a unit of %@ was expected.",
    "La variable «%@» está definida dos veces.":
      "The variable “%@” is defined twice.",
    "La variable «%@» no encontró ninguna fracción con esos límites.":
      "The variable “%@” didn't find any fraction with those limits.",
    "La variable «%@» no tiene ningún valor posible con %lld decimales entre %@ y %@.":
      "The variable “%1$@” has no possible value with %2$lld decimal places between %3$@ and %4$@.",
    "La variable «%@» no tiene ningún valor posible: el rango excluye todo.":
      "The variable “%@” has no possible value: the range excludes everything.",
    "La variable «%@» no tiene opciones para elegir.":
      "The variable “%@” has no options to choose from.",
    "La variable «%@» tiene el rango al revés (min %@ > max %@).":
      "The variable “%1$@” has its range backwards (min %2$@ > max %3$@).",
    "La variable «%@» tiene un rango real no válido.":
      "The variable “%@” has an invalid real range.",
    "La varianza y la desviación típica muestrales necesitan al menos 2 datos":
      "The sample variance and sample standard deviation need at least 2 data points",
    "Las coordenadas %@ y %@ están bien.":
      "The %1$@ and %2$@ coordinates are correct.",
    "Las coordenadas deben ser números, sin letras (aparece «%@»).":
      "Coordinates must be numbers, not letters (“%@”).",
    "Los datos deben ser números finitos":
      "The data must be finite numbers",
    "Los extremos deben ser números, sin letras (aparece «%@»).":
      "The endpoints must be numbers, with no letters (“%@” appears).",
    "Los extremos están al revés: el menor va primero.":
      "The endpoints are reversed: the smaller one comes first.",
    "Los grados de libertad deben ser un número positivo":
      "The degrees of freedom must be a positive number",
    "Los intervalos están bien, pero revisa los extremos.":
      "The intervals are right, but check the endpoints.",
    "Los intervalos están bien, pero revisa los extremos: en x = %@ debe ir corchete [ ].":
      "The intervals are right, but check the endpoints: at x = %@ you need a square bracket [ ].",
    "Los intervalos están bien, pero revisa los extremos: en x = %@ debe ir paréntesis ( ).":
      "The intervals are right, but check the endpoints: at x = %@ you need a parenthesis ( ).",
    "Los valores están bien, pero el orden importa.":
      "The values are right, but the order matters.",
    "Los valores son los correctos, pero la cantidad de repeticiones no coincide.":
      "The values are correct, but the number of repetitions doesn't match.",
    "Mencionaste %lld de %lld ideas clave: te falta incluir alguna.":
      "You mentioned %1$lld of %2$lld key ideas: you're missing one.",
    "Ninguna coordenada coincide: revisa el procedimiento.":
      "No coordinate matches: check the procedure.",
    "No aparece ninguna de las ideas clave que se esperan.":
      "None of the expected key ideas appear.",
    "No conozco la función «%@»":
      "I don't recognize the function \"%@\"",
    "No conozco la función «%@». ¿Quisiste decir «%@»?":
      "I don't recognize the function \"%1$@\". Did you mean \"%2$@\"?",
    "No encontré ningún intervalo.":
      "I couldn't find any range.",
    "No entiendo el signo de comparación «%@».":
      "I don't understand the comparison operator “%@”.",
    "No entiendo tu respuesta.":
      "I don't understand your answer.",
    "No entiendo «%@» como intervalo: usa notación como (1, 3] o desigualdades como x < 3.":
      "I don't understand “%@” as an interval: use notation like (1, 3] or inequalities like x < 3.",
    "No entiendo «%@» en este lugar":
      "I don't understand “%@” here",
    "No es correcto.":
      "That's not correct.",
    "No existe la raíz cuadrada (real) de un número negativo":
      "A negative number doesn't have a (real) square root",
    "No hay moda: ningún valor se repite":
      "There's no mode: no value repeats",
    "No hay una moda única: %@ se repiten %lld veces cada uno":
      "There's no single mode: each of %1$@ repeats %2$lld times",
    "No he podido comprobar a tiempo si tu ecuación tiene las mismas soluciones que la esperada: escríbela de forma más sencilla.":
      "I couldn't check in time whether your equation has the same solutions as the expected one: write it in a simpler way.",
    "No pude leer el extremo «%@» (%@).":
      "I couldn't read the endpoint \"%1$@\" (%2$@).",
    "No pude leer la coordenada «%@».":
      "I couldn't read the coordinate \"%@\".",
    "No pude leer la coordenada «%@»: %@.":
      "I couldn't read the coordinate \"%1$@\": %2$@.",
    "No pude leer tu ecuación. Escribe una ecuación con un solo «=», por ejemplo y = 2x + 1.":
      "I couldn't read your equation. Enter an equation with a single \"=\", for example y = 2x + 1.",
    "No pude leer tu ecuación: %@. Escribe una ecuación con un solo «=», por ejemplo y = 2x + 1.":
      "I couldn't read your equation: %@. Enter an equation with a single \"=\", for example y = 2x + 1.",
    "No pude leer tu expresión.":
      "I couldn't read your expression.",
    "No pude leer tu expresión: %@. Usa * para multiplicar, ^ para potencias, / para fracciones, y sqrt(), sin(), ln()… para funciones.":
      "I couldn't read your expression: %@. Use * to multiply, ^ for powers, / for fractions, and sqrt(), sin(), ln()… for functions.",
    "No pude leer tu intervalo.":
      "I couldn't read your interval.",
    "No pude leer tu respuesta como un número.":
      "I couldn't read your answer as a number.",
    "No pude leer tu respuesta.":
      "I couldn't read your answer.",
    "No pude leer «%@»":
      "I couldn't read \"%@\"",
    "No pude leer «%@» (%@)":
      "I couldn't read \"%1$@\" (%2$@)",
    "No pude leer «%@» como un número: %@.":
      "I couldn't read \"%1$@\" as a number: %2$@.",
    "No pude leer «%@»: %@.":
      "I couldn't read \"%1$@\": %2$@.",
    "No puedo comprobar esta respuesta con la precisión solicitada. Pide revisar el ejercicio.":
      "I cannot check this answer at the requested precision. Ask for the exercise to be reviewed.",
    "No reconozco el símbolo «%@»":
      "I don't recognize the symbol \"%@\"",
    "No reconozco la unidad «%@».":
      "I don't recognize the unit \"%@\".",
    "No se pudo cumplir las restricciones (%@) tras %lld intentos: revisa que los rangos de las variables las permitan.":
      "Couldn't satisfy the constraints (%1$@) after %2$lld attempts. Check that the variable ranges allow them.",
    "No se pudo interpretar el intervalo esperado del ejercicio («%@»).":
      "Couldn’t interpret the interval expected by the exercise (“%@”).",
    "No se pudo interpretar el punto esperado del ejercicio («%@»).":
      "Couldn’t interpret the point expected by the exercise (“%@”).",
    "No se pudo interpretar la ecuación esperada del ejercicio («%@»).":
      "Couldn’t interpret the equation expected by the exercise (“%@”).",
    "No se pudo interpretar la respuesta esperada del ejercicio («%@»).":
      "Couldn’t interpret the answer expected by the exercise (“%@”).",
    "No se puede calcular el módulo con divisor 0":
      "Can't calculate modulo with a zero divisor",
    "No se puede dividir entre cero":
      "Can't divide by zero.",
    "Número mal escrito":
      "Malformed number",
    "Número mal escrito: tiene dos puntos decimales":
      "Malformed number: it has two decimal points",
    "Parece que cortaste los decimales en lugar de redondear.":
      "Looks like you truncated the decimals instead of rounding.",
    "Parece que cortaste los decimales en lugar de redondear; escribe el valor exacto o redondea al final.":
      "Looks like you truncated the decimals instead of rounding; enter the exact value or round at the end.",
    "Parece que escribiste los ángulos en grados, pero aquí se leen en radianes: usa el símbolo ° (por ejemplo sin(30°)) o pasa el ángulo a radianes.":
      "Looks like you entered the angles in degrees, but they're read in radians here: use the ° symbol (for example sin(30°)) or convert the angle to radians.",
    "Parece que escribiste los ángulos en radianes, pero aquí se leen en grados: pasa el ángulo a grados (π rad = 180°).":
      "Looks like you entered the angles in radians, but they're read in degrees here: convert the angle to degrees (π rad = 180°).",
    "Parece que intercambiaste «%@» y «%@» (es la ecuación de la inversa).":
      "Looks like you swapped \"%1$@\" and \"%2$@\" (it's the equation for the inverse).",
    "Parece que mezclaste porcentaje y fracción (factor 100).":
      "Looks like you mixed up percentage and fraction (factor of 100).",
    "Parece que multiplicaste por 100 de más: revisa si la respuesta va en porcentaje o como fracción.":
      "Looks like you multiplied by 100 extra: check whether the answer should be a percentage or a fraction.",
    "Parece que olvidaste pasar a porcentaje: la respuesta está multiplicada por 100.":
      "Looks like you forgot to convert to a percentage: the answer is multiplied by 100.",
    "Parece que te faltó elevar al cuadrado.":
      "Looks like you forgot to square it.",
    "Parece que te faltó sacar la raíz cuadrada.":
      "Looks like you forgot to take the square root.",
    "Parece que usaste el recíproco: ¿invertiste el numerador y el denominador?":
      "Looks like you used the reciprocal: did you flip the numerator and the denominator?",
    "Parece que usaste grados donde la respuesta está en radianes.":
      "Looks like you used degrees where the answer is in radians.",
    "Parece que usaste radianes donde la respuesta está en grados.":
      "Looks like you used radians where the answer is in degrees.",
    "Revisa la conversión de unidades: el número coincide pero la unidad escrita (%@) no equivale a %@.":
      "Check the unit conversion: the number matches, but the unit you wrote (%1$@) isn’t equivalent to %2$@.",
    "Revisa la conversión de unidades: el número coincide pero la unidad escrita (%@) no equivale a la esperada.":
      "Check the unit conversion: the number matches, but the unit you wrote (%@) isn’t equivalent to the expected one.",
    "Revisa los signos de las coordenadas.":
      "Check the signs of the coordinates.",
    "Si es una diferencia de temperatura, está bien (una variación de 1 K es una variación de 1 °C); si es una temperatura, recuerda que K = °C + %@.":
      "If it's a temperature difference, that's fine (a change of 1 K is a change of 1 °C); if it's a temperature, remember that K = °C + %@.",
    "Sobra un paréntesis de cierre «%@»":
      "Extra closing parenthesis \"%@\"",
    "Sobra una barra de valor absoluto «|»":
      "Extra absolute value bar \"|\"",
    "Sobra una coma o punto y coma: aquí no se admiten listas":
      "Extra comma or semicolon: lists aren't allowed here",
    "Subíndice no válido":
      "Invalid subscript",
    "Sí hay solución: revisa si descartaste un valor que en realidad era válido.":
      "There is a solution: check whether you discarded a value that was actually valid.",
    "Te falta incluir alguna parte de la solución: revisa la tabla de signos, ese intervalo también cumple.":
      "You're missing part of the solution: check the sign chart, that interval works too.",
    "Te falta una solución: revisa si descartaste un valor válido o si la ecuación tiene más de una raíz.":
      "You're missing a solution: check whether you discarded a valid value or the equation has more than one root.",
    "Te faltan %lld soluciones.": {
      one: "You're missing %lld solution.",
      other: "You're missing %lld solutions.",
    },
    "Tienes las coordenadas %@ y %@ intercambiadas: el orden es (%@).":
      "You have the %1$@ and %2$@ coordinates swapped: the order is (%3$@).",
    "Tu conjunto no coincide con la solución: rehaz la tabla de signos, marca los valores críticos y une solo los intervalos que cumplen.":
      "Your answer doesn't match the solution: redo the sign chart, mark the critical values, and join only the intervals that satisfy it.",
    "Tu conjunto no coincide: acertaste %lld de %lld.":
      "Your answer doesn't match: you got %1$lld of %2$lld right.",
    "Tu conjunto no coincide: ningún valor es correcto.":
      "Your answer doesn't match: none of the values are correct.",
    "Tu decimal es una aproximación del valor exacto: escribe el valor exacto (fracción o radical) o usa más cifras.":
      "Your decimal is an approximation of the exact value: enter the exact value (fraction or radical) or use more digits.",
    "Tu decimal es una aproximación del valor exacto: escribe el valor exacto (fracción, raíz, π…).":
      "Your decimal is an approximation of the exact value: enter the exact value (fraction, root, π…).",
    "Tu expresión depende de «%@», pero la respuesta es un número: revisa el procedimiento.":
      "Your expression depends on “%@”, but the answer is a number: check your work.",
    "Tu expresión difiere de la correcta por un factor de 10^%@.":
      "Your expression differs from the correct one by a factor of 10^%@.",
    "Tu expresión es el doble de la correcta: revisa si te sobra un factor 2.":
      "Your expression is twice the correct one: check whether you have an extra factor of 2.",
    "Tu expresión es el recíproco de la correcta: ¿intercambiaste numerador y denominador?":
      "Your expression is the reciprocal of the correct one: did you swap numerator and denominator?",
    "Tu expresión es la mitad de la correcta: revisa si te falta un factor 2.":
      "Your expression is half the correct one: check whether you're missing a factor of 2.",
    "Tu expresión es un múltiplo constante de la correcta: revisa el coeficiente.":
      "Your expression is a constant multiple of the correct one: check the coefficient.",
    "Tu expresión se diferencia de la correcta en 1: revisa el término independiente.":
      "Your expression differs from the correct one by 1: check the constant term.",
    "Tu expresión se diferencia de la correcta en una constante: revisa el término independiente.":
      "Your expression differs from the correct one by a constant: check the constant term.",
    "Tu lista no coincide.":
      "Your list doesn't match.",
    "Tu lista no coincide: acertaste %lld de %lld.":
      "Your list doesn't match: you got %1$lld of %2$lld right.",
    "Tu número coincide con el resultado expresado en %@, pero aquí se pide en %@: convierte la unidad y escríbela.":
      "Your number matches the result expressed in %1$@, but here it's requested in %2$@: convert the unit and write it.",
    "Tu número coincide con el resultado expresado en %@, pero aquí se pide en %@: convierte la unidad.":
      "Your number matches the result expressed in %1$@, but here it's asked for in %2$@: convert the unit.",
    "Tu número es una aproximación decimal del valor exacto: escribe el valor exacto (fracción, raíz, π…).":
      "Your number is a decimal approximation of the exact value: enter the exact value (fraction, root, π…).",
    "Tu respuesta difiere por un factor de 100.":
      "Your answer differs by a factor of 100.",
    "Tu respuesta difiere por un factor de 10^%@: revisa la coma decimal o la conversión de unidades.":
      "Your answer differs by a factor of 10^%@: check your decimal separator or the unit conversion.",
    "Tu respuesta es el doble de la correcta: revisa si te sobra un factor 2.":
      "Your answer is twice the correct one: check whether you have an extra factor of 2.",
    "Tu respuesta es la mitad de la correcta: revisa si te falta un factor 2.":
      "Your answer is half the correct one: check whether you're missing a factor of 2.",
    "Tu respuesta tiene la letra «%@»: aquí se espera un número (o una expresión numérica como sqrt(2)/2).":
      "Your answer contains the character “%@”: a number (or a numeric expression like sqrt(2)/2) is expected here.",
    "Tus valores coinciden donde las dos expresiones existen, pero el dominio no es el mismo: revisa raíces, logaritmos, valores absolutos y denominadores.":
      "Your values match wherever both expressions exist, but the domain isn't the same: check roots, logarithms, absolute values, and denominators.",
    "Un intervalo con los dos extremos iguales solo existe como [a, a].":
      "An interval with both endpoints equal only exists as [a, a].",
    "Un intervalo tiene solo dos extremos, por ejemplo (2, 5).":
      "An interval has only two endpoints, for example (2, 5).",
    "Un punto de %lld coordenadas se escribe así: %@. Tú escribiste %lld valor(es).":
      "A point with %1$lld coordinates is written like this: %2$@. You entered %3$lld value(s).",
    "Una de las coordenadas no es un número real.":
      "One of the coordinates isn't a real number.",
    "Una ecuación lleva un solo signo «=»":
      "An equation has only one “=” sign",
    "Une los intervalos con el símbolo ∪ (puedes escribir la letra U): por ejemplo (-inf, -2) U (4, inf).":
      "Join the intervals with the ∪ symbol (you can type the letter U): for example (-inf, -2) U (4, inf).",
    "Uno de tus valores no es solución: sustitúyelo en la ecuación original y revisa el dominio (¿solución extraña?).":
      "One of your values isn't a solution: substitute it into the original equation and check the domain (extraneous solution?).",
    "Usa solo la variable %@ (no «%@»).":
      "Use only the variable %1$@ (not “%2$@”).",
    "Usa solo las variables %@ (no «%@»).":
      "Use only the variables %1$@ (not “%2$@”).",
    "Usa una sola variable en las desigualdades (aparecen «%@» y «%@»).":
      "Use a single variable in the inequalities (“%1$@” and “%2$@” both appear).",
    "aceleración":
      "acceleration",
    "acosh solo existe para x ≥ 1":
      "acosh is only defined for x ≥ 1",
    "atan2(0, 0) no está definido":
      "atan2(0, 0) is undefined",
    "atanh solo existe para |x| < 1":
      "atanh is only defined for |x| < 1",
    "calor específico":
      "specific heat",
    "cantidad de sustancia":
      "amount of substance",
    "cantidad por masa":
      "amount per mass",
    "capacidad térmica":
      "heat capacity",
    "capacitancia":
      "capacitance",
    "carga eléctrica":
      "electric charge",
    "chi2cdf(a, b, gl), por ejemplo chi2cdf(0, 3.84, 1)":
      "chi2cdf(a, b, df), for example chi2cdf(0, 3.84, 1)",
    "chi2pdf no está definida en x = 0 con menos de 2 grados de libertad":
      "chi2pdf is undefined at x = 0 with fewer than 2 degrees of freedom",
    "chi2pdf(x, gl)":
      "chi2pdf(x, df)",
    "concentración molar":
      "molar concentration",
    "constante de los gases":
      "gas constant",
    "corriente eléctrica":
      "electric current",
    "densidad":
      "density",
    "energía":
      "energy",
    "frecuencia":
      "frequency",
    "fuerza":
      "force",
    "indefinido":
      "undefined",
    "invnorm(0.975) o invnorm(p, μ, σ)":
      "invnorm(0.975) or invnorm(p, μ, σ)",
    "invt(p, gl), por ejemplo invt(0.975, 10)":
      "invt(p, df), for example invt(0.975, 10)",
    "k debe ser un número entero":
      "k must be an integer",
    "longitud":
      "length",
    "masa":
      "mass",
    "masa molar":
      "molar mass",
    "nCr necesita números no negativos":
      "nCr requires nonnegative numbers",
    "nPr necesita números no negativos":
      "nPr requires nonnegative numbers",
    "normalcdf(-1.96, 1.96) o normalcdf(a, b, μ, σ)":
      "normalcdf(-1.96, 1.96) or normalcdf(a, b, μ, σ)",
    "potencia":
      "power",
    "presión":
      "pressure",
    "resistencia":
      "resistance",
    "tcdf(a, b, gl), por ejemplo tcdf(-2, 2, 10)":
      "tcdf(a, b, df), for example tcdf(-2, 2, 10)",
    "temperatura":
      "temperature",
    "tiempo":
      "time",
    "una cantidad sin unidades":
      "a quantity with no units",
    "velocidad":
      "speed",
    "voltaje":
      "voltage",
    "volumen":
      "volume",
    "«%@» es un texto (%@), no un número: no se puede usar en una cuenta.":
      "“%1$@” is text (%2$@), not a number: it can’t be used in a calculation.",
    "«%@» necesita %lld argumentos y recibió %lld: por ejemplo %@":
      "“%1$@” needs %2$lld arguments and received %3$lld: for example %4$@",
    "«%@» necesita 1 argumento y recibió %lld: por ejemplo %@":
      "“%1$@” requires 1 argument but received %2$lld—for example %3$@",
    "«%@» necesita al menos %lld argumentos y recibió %lld: por ejemplo %@":
      "“%1$@” needs at least %2$lld arguments and received %3$lld: for example %4$@",
    "«%@» necesita al menos 1 argumento y recibió %lld: por ejemplo %@":
      "“%1$@” requires at least 1 argument but received %2$lld—for example %3$@",
    "«%@» necesita el número de cifras entre paréntesis: por ejemplo {{%@(2):x}}.":
      "“%1$@” needs the number of digits in parentheses: for example {{%2$@(2):x}}.",
    "«%@» necesita entre %lld y %lld argumentos y recibió %lld: por ejemplo %@":
      "“%1$@” needs between %2$lld and %3$lld arguments and received %4$lld: for example %5$@",
    "«%@» necesita paréntesis: por ejemplo %@":
      "“%1$@” needs parentheses: for example %2$@",
    "«%@» recibe demasiados argumentos":
      "“%@” takes too many arguments",
    "«%@» recibió %lld argumento(s) y no los admite":
      "“%1$@” received %2$lld argument(s) and doesn't accept them",
    "«%@» tiene la letra «%@»: escribe solo números (o expresiones numéricas), separados por comas":
      "“%1$@” contains the letter “%2$@”: type only numbers (or numeric expressions), separated by commas",
    "«mod» necesita un número a cada lado (por ejemplo 7 mod 3)":
      "“mod” needs a number on each side (for example 7 mod 3)",
    "ángulo":
      "angle",
    "área":
      "area",
  },
  "it": {
    "%@ solo está definido para números enteros":
      "%@ è definito solo per numeri interi",
    "%@(n, p, k), por ejemplo %@(10, 0.5, 3)":
      "%1$@(n, p, k), ad esempio %2$@(10, 0.5, 3)",
    "%@(λ, k), por ejemplo %@(3, 2)":
      "%1$@(λ, k), ad esempio %2$@(3, 2)",
    "(Corchete si el valor se incluye; paréntesis si no, o si es ∞ o hace cero un denominador.)":
      "(Parentesi quadra se il valore è incluso; tonda se non lo è, oppure se è ∞ o annulla un denominatore.)",
    "0^0 es indeterminado":
      "0^0 è indeterminato",
    "Alguno de tus valores es una aproximación decimal: escribe los valores exactos (fracciones o radicales) o usa más cifras.":
      "Alcuni dei tuoi valori sono approssimazioni decimali: scrivi i valori esatti (frazioni o radicali) o usa più cifre.",
    "Algunos de tus valores no son solución: sustitúyelos en la ecuación original y revisa el dominio.":
      "Alcuni dei tuoi valori non sono soluzioni: sostituiscili nell’equazione originale e controlla il dominio.",
    "Cada desigualdad debe tener la variable de un lado y un número del otro (por ejemplo x < 3).":
      "Ogni disequazione deve avere la variabile da un lato e un numero dall’altro (ad esempio x < 3).",
    "Casi: los signos de tus soluciones están al revés.":
      "Quasi: i segni delle tue soluzioni sono invertiti.",
    "Casi: revisa el redondeo; se pide con %lld decimales y hay que redondear solo al final de todos los cálculos.": {
      one: "Quasi: controlla l’arrotondamento; è richiesto con %lld decimale e bisogna arrotondare solo alla fine di tutti i calcoli.",
      other: "Quasi: controlla l’arrotondamento; è richiesto con %lld decimali e bisogna arrotondare solo alla fine di tutti i calcoli.",
    },
    "Casi: revisa el redondeo; se pide con 1 decimal y hay que redondear solo al final de todos los cálculos.":
      "Quasi: controlla l’arrotondamento; è richiesto con 1 decimale e bisogna arrotondare solo alla fine di tutti i calcoli.",
    "Casi: revisa el signo de «%@» dentro de la expresión (aparece %@ donde debería haber -%@, o al revés).":
      "Quasi: controlla il segno di «%1$@» nell’espressione (compare %2$@ dove dovrebbe esserci -%3$@, o viceversa).",
    "Casi: revisa el signo de «%@» en tu ecuación.":
      "Quasi: controlla il segno di «%@» nella tua equazione.",
    "Casi: revisa el signo de «%@» y «%@» en tu ecuación.":
      "Quasi: controlla i segni di «%1$@» e «%2$@» nella tua equazione.",
    "Casi: revisa el signo de «%@», «%@» y «%@» en tu ecuación.":
      "Quasi: controlla i segni di «%1$@», «%2$@» e «%3$@» nella tua equazione.",
    "Casi: revisa la ortografía (%@).":
      "Quasi: controlla l’ortografia (%@).",
    "Casi: sobra el signo menos; revisa el signo del resultado.":
      "Quasi: c’è un segno meno di troppo; controlla il segno del risultato.",
    "Casi: te faltó el signo menos.":
      "Quasi: manca il segno meno.",
    "Casi: tu expresión es la opuesta de la correcta; revisa un signo.":
      "Quasi: la tua espressione è l’opposta di quella corretta; controlla un segno.",
    "Cuidado con el signo: tu expresión coincide con la correcta solo cuando ésta es positiva (recuerda que √(x²) = |x|).":
      "Attenzione al segno: la tua espressione coincide con quella corretta solo quando è positiva (ricorda che √(x²) = |x|).",
    "Después de la lista de datos falta cerrar el paréntesis de «%@»":
      "Dopo l’elenco dei dati manca la parentesi chiusa di «%@»",
    "El apóstrofo «'» no se usa en una expresión: para una derivada escribe solo la expresión (2x, no f'(x))":
      "L’apostrofo «'» non si usa in un’espressione: per una derivata scrivi solo l’espressione (2x, non f'(x))",
    "El arcocosecante solo existe para |x| ≥ 1":
      "L’arcocosecante esiste solo per |x| ≥ 1",
    "El arcocoseno solo existe para valores entre -1 y 1":
      "L’arcocoseno esiste solo per valori tra -1 e 1",
    "El arcosecante solo existe para |x| ≥ 1":
      "L’arcosecante esiste solo per |x| ≥ 1",
    "El arcoseno solo existe para valores entre -1 y 1":
      "L’arcoseno esiste solo per valori tra -1 e 1",
    "El ejercicio no tiene respuestas aceptadas.":
      "L’esercizio non ha risposte accettate.",
    "El extremo «%@» no es válido: %@.":
      "L’estremo «%1$@» non è valido: %2$@.",
    "El factorial de %@ es demasiado grande":
      "Il fattoriale di %@ è troppo grande",
    "El factorial no está definido para números negativos":
      "Il fattoriale non è definito per numeri negativi",
    "El factorial solo está definido para números enteros":
      "Il fattoriale è definito solo per numeri interi",
    "El infinito siempre va con paréntesis, nunca con corchete.":
      "L’infinito va sempre con la parentesi tonda, mai con la quadra.",
    "El logaritmo solo existe para números positivos":
      "Il logaritmo esiste solo per numeri positivi",
    "El mínimo común múltiplo es demasiado grande":
      "Il minimo comune multiplo è troppo grande",
    "El nombre de variable «%@» no es válido: usa letras, números y guion bajo, sin empezar por número.":
      "Il nome della variabile «%@» non è valido: usa lettere, numeri e trattino basso, senza iniziare con un numero.",
    "El nombre «%@» está reservado (es una constante o un operador): elige otro nombre de variable.":
      "Il nome «%@» è riservato (è una costante o un operatore): scegli un altro nome di variabile.",
    "El número de decimales solo está definido para números enteros":
      "Il numero di cifre decimali è definito solo per numeri interi",
    "El número es demasiado grande":
      "Il numero è troppo grande",
    "El número es demasiado grande para escribirlo así":
      "Il numero è troppo grande per scriverlo così",
    "El número «%@» no es válido: %@.":
      "Il numero «%1$@» non è valido: %2$@.",
    "El rango de la variable «%@» es demasiado grande.":
      "L’intervallo della variabile «%@» è troppo grande.",
    "El resultado de nCr es demasiado grande":
      "Il risultato di nCr è troppo grande",
    "El resultado de nPr es demasiado grande":
      "Il risultato di nPr è troppo grande",
    "El resultado es demasiado grande":
      "Il risultato è troppo grande",
    "El símbolo de grados «°» no está permitido aquí":
      "Il simbolo dei gradi «°» non è consentito qui",
    "El valor es correcto, pero en notación científica la parte decimal debe estar entre 1 y 10 (por ejemplo %@e4).":
      "Il valore è corretto, ma in notazione scientifica la parte decimale deve essere compresa tra 1 e 10 (ad esempio %@e4).",
    "El valor es correcto, pero escríbelo como fracción (por ejemplo 3/4).":
      "Il valore è corretto, ma scrivilo come frazione (ad esempio 3/4).",
    "El valor es correcto, pero escríbelo como fracción simplificada (por ejemplo 3/4).":
      "Il valore è corretto, ma scrivilo come frazione ridotta ai minimi termini (ad esempio 3/4).",
    "El valor es correcto, pero escríbelo como número decimal (por ejemplo %@).":
      "Il valore è corretto, ma scrivilo come numero decimale (ad esempio %@).",
    "El valor es correcto, pero escríbelo como número entero.":
      "Il valore è corretto, ma scrivilo come numero intero.",
    "El valor es correcto, pero escríbelo como número mixto (por ejemplo 1 3/4).":
      "Il valore è corretto, ma scrivilo come numero misto (ad esempio 1 3/4).",
    "El valor es correcto, pero escríbelo como porcentaje, con el símbolo %.":
      "Il valore è corretto, ma scrivilo come percentuale, con il simbolo %.",
    "El valor es correcto, pero escríbelo en notación científica (por ejemplo %@e4 o %@×10^4).":
      "Il valore è corretto, ma scrivilo in notazione scientifica (ad esempio %1$@e4 o %2$@×10^4).",
    "El valor es correcto, pero falta simplificar la fracción.":
      "Il valore è corretto, ma la frazione va ancora semplificata.",
    "El valor es correcto, pero falta simplificar la fracción: %@/%@ = %@.":
      "Il valore è corretto, ma la frazione va ancora semplificata: %1$@/%2$@ = %3$@.",
    "El valor es correcto, pero se espera como decimal redondeado a %lld decimales: %@.":
      "Il valore è corretto, ma è atteso come decimale arrotondato a %1$lld decimali: %2$@.",
    "El valor es correcto, pero se espera como decimal redondeado a 1 decimal: %@.":
      "Il valore è corretto, ma è atteso come decimale arrotondato a 1 decimale: %@.",
    "El valor es correcto, pero se pide redondeado a %lld decimales.": {
      one: "Il valore è corretto, ma va arrotondato a %lld decimale.",
      other: "Il valore è corretto, ma va arrotondato a %lld decimali.",
    },
    "El valor es correcto, pero se pide redondeado a 1 decimal.":
      "Il valore è corretto, ma va arrotondato a 1 decimale.",
    "El índice de la raíz no puede ser 0":
      "L’indice della radice non può essere 0",
    "En %@ el área (probabilidad) debe estar entre 0 y 1, sin incluirlos":
      "In %@ l’area (probabilità) deve essere compresa tra 0 e 1, esclusi",
    "En %@ la desviación típica σ debe ser un número positivo":
      "In %@ la deviazione standard σ deve essere un numero positivo",
    "En este caso la expresión no está definida: la respuesta correcta es «indefinido» (DNE).":
      "In questo caso l’espressione non è definita: la risposta corretta è «indefinito» (DNE).",
    "En la binomial, k (número de éxitos) debe ser un número entero":
      "Nella binomiale, k (numero di successi) deve essere un numero intero",
    "En la binomial, la probabilidad p debe estar entre 0 y 1":
      "Nella binomiale, la probabilità p deve essere compresa tra 0 e 1",
    "En la binomial, n (número de ensayos) debe ser un número entero":
      "Nella binomiale, n (numero di prove) deve essere un numero intero",
    "En la binomial, n (número de ensayos) no puede ser negativo":
      "Nella binomiale, n (numero di prove) non può essere negativo",
    "En la distribución de Poisson λ debe ser un número positivo":
      "Nella distribuzione di Poisson λ deve essere un numero positivo",
    "En la restricción «%@»: %@":
      "Nel vincolo «%1$@»: %2$@",
    "En x = %@ debe ir corchete [ ].":
      "Per x = %@ ci vuole la parentesi quadra [ ].",
    "En x = %@ debe ir paréntesis ( ).":
      "Per x = %@ ci vuole la parentesi tonda ( ).",
    "En zscore(x, μ, σ) la desviación típica σ debe ser positiva":
      "In zscore(x, μ, σ) la deviazione standard σ deve essere positiva",
    "Entendí %@ como %@; si querías %@ escribe %@":
      "Ho interpretato %1$@ come %2$@; se intendevi %3$@, scrivi %4$@",
    "Entendí log(%@, %@) como el logaritmo en base %@ de %@; si querías el logaritmo de %@ en base %@, escribe log_%@(%@)":
      "Ho interpretato log(%1$@, %2$@) come il logaritmo di %4$@ in base %3$@; se volevi il logaritmo di %5$@ in base %6$@, scrivi log_%7$@(%8$@)",
    "Es equivalente a la respuesta, pero todavía tiene letras: simplifícala hasta llegar a un número.":
      "È equivalente alla risposta, ma contiene ancora lettere: semplificala fino a ottenere un numero.",
    "Es equivalente, pero falta expandir: multiplica y reduce los términos semejantes.":
      "È equivalente, ma devi ancora espandere: moltiplica e riduci i termini simili.",
    "Es equivalente, pero falta factorizar por completo.":
      "È equivalente, ma devi ancora scomporre completamente in fattori.",
    "Es equivalente, pero falta reducir la fracción a su mínima expresión.":
      "È equivalente, ma devi ancora ridurre la frazione ai minimi termini.",
    "Es equivalente, pero falta simplificar.":
      "È equivalente, ma va ancora semplificata.",
    "Es equivalente, pero no puedes usar «%@» en esta respuesta.":
      "È equivalente, ma non puoi usare «%@» in questa risposta.",
    "Esa ecuación no es equivalente a la esperada: no tiene el mismo conjunto solución.":
      "Questa equazione non è equivalente a quella attesa: non ha lo stesso insieme delle soluzioni.",
    "Esa ecuación no tiene solución: sustituye tus valores en la ecuación original y revisa el dominio.":
      "Questa equazione non ha soluzioni: sostituisci i tuoi valori nell’equazione originale e controlla il dominio.",
    "Esa expresión no da un número real: %@.":
      "Questa espressione non dà un numero reale: %@.",
    "Esa expresión sí está definida: revisa tu cálculo.":
      "Questa espressione è definita: controlla il calcolo.",
    "Esa palabra no admite subíndice":
      "Questa parola non ammette pedice",
    "Esa potencia no es un número real (base negativa con exponente fraccionario)":
      "Questa potenza non è un numero reale (base negativa con esponente frazionario)",
    "Esas coordenadas son aproximaciones decimales de las correctas: escribe los valores exactos (fracciones, raíces como √2/2, π…).":
      "Queste coordinate sono approssimazioni decimali di quelle corrette: scrivi i valori esatti (frazioni, radici come √2/2, π…).",
    "Escogiste justo los intervalos contrarios: revisa si buscabas donde la expresión es positiva (>) o negativa (<) y prueba un punto en cada intervalo.":
      "Hai scelto proprio gli intervalli opposti: controlla se cercavi dove l’espressione è positiva (>) o negativa (<) e prova un punto in ciascun intervallo.",
    "Escribe al menos un valor, por ejemplo 2, -3.":
      "Scrivi almeno un valore, ad esempio 2, -3.",
    "Escribe solo la expresión (sin ecuación): lo que va a la izquierda del «=» no es un nombre como y o f(x).":
      "Scrivi solo l’espressione (senza equazione): ciò che precede l’«=» non è un nome come y o f(x).",
    "Escribe solo la expresión, con un único signo «=» como máximo (por ejemplo f(x) = 2x+1).":
      "Scrivi solo l’espressione, con al massimo un segno «=» (ad esempio f(x) = 2x+1).",
    "Escribe solo el número y la unidad (%@), sin más palabras.":
      "Scrivi solo il numero e l’unità (%@), senza altre parole.",
    "Escribe solo el número, sin unidades ni palabras detrás.":
      "Scrivi solo il numero, senza unità né parole dopo.",
    "Escribe tu ecuación.":
      "Scrivi la tua equazione.",
    "Escribe tu respuesta con letras o números.":
      "Scrivi la tua risposta usando lettere o numeri.",
    "Escribe tu respuesta.":
      "Scrivi la tua risposta.",
    "Escribe un solo punto, con el formato (x, y).":
      "Scrivi un solo punto, nel formato (x, y).",
    "Escribe una expresión":
      "Scrivi un’espressione",
    "Eso es una desigualdad; aquí se espera una ecuación con «=»":
      "Questa è una disequazione; qui è attesa un’equazione con «=»",
    "Estás a 1 de distancia de la respuesta: revisa el último paso (¿sumaste o restaste 1 de más?).":
      "Sei a distanza 1 dalla risposta: controlla l’ultimo passaggio (hai sommato o sottratto 1 di troppo?).",
    "Estás muy cerca: parece un problema de redondeo (redondea solo al final de todos los cálculos).":
      "Sei molto vicino: sembra un problema di arrotondamento (arrotonda solo alla fine di tutti i calcoli).",
    "Falta cerrar el subíndice":
      "Manca la chiusura del pedice",
    "Falta cerrar el valor absoluto con otra barra «|»":
      "Manca la barra di chiusura «|» del valore assoluto",
    "Falta cerrar un paréntesis":
      "Manca una parentesi chiusa",
    "Falta cerrar «}}» en la plantilla: «%@»":
      "Manca la chiusura «}}» nel modello: «%@»",
    "Falta el argumento de «%@»: por ejemplo %@":
      "Manca l’argomento di «%1$@»: ad esempio %2$@",
    "Falta el argumento del logaritmo":
      "Manca l’argomento del logaritmo",
    "Falta el argumento dentro de los paréntesis de «%@»":
      "Manca l’argomento dentro le parentesi di «%@»",
    "Falta el operador «*» antes de «%@»":
      "Manca l’operatore «*» prima di «%@»",
    "Falta el signo «=» de la ecuación":
      "Manca il segno «=» nell’equazione",
    "Falta el valor de la variable «%@»":
      "Manca il valore della variabile «%@»",
    "Falta la coma entre los extremos del intervalo, por ejemplo (2, 5).":
      "Manca la virgola tra gli estremi dell’intervallo, ad esempio (2, 5).",
    "Falta la expresión a la derecha del «=»":
      "Manca l’espressione a destra dell’«=»",
    "Falta la expresión a la izquierda del «=»":
      "Manca l’espressione a sinistra dell’«=»",
    "Falta la unidad (%@).":
      "Manca l’unità (%@).",
    "Falta la unidad.":
      "Manca l’unità.",
    "Falta lo que va después del signo «=».":
      "Manca ciò che viene dopo il segno «=».",
    "Falta un número en uno de los extremos.":
      "Manca un numero a uno degli estremi.",
    "Falta un número o expresión antes de «%@»":
      "Manca un numero o un’espressione prima di «%@»",
    "Falta un operador antes de «%@»":
      "Manca un operatore prima di «%@»",
    "Falta un operador antes de «%@»: escribe «%@» o usa paréntesis":
      "Manca un operatore prima di «%1$@»: scrivi «%2$@» o usa le parentesi",
    "Falta un operador antes de «%@»: escribe «*» entre los dos factores":
      "Manca un operatore prima di «%@»: scrivi «*» tra i due fattori",
    "Falta un operador antes de «%@»: para un subíndice escribe «%@»; para multiplicar, «%@»":
      "Manca un operatore prima di «%1$@»: per un pedice scrivi «%2$@»; per moltiplicare, «%3$@»",
    "Falta una expresión junto al signo de comparación":
      "Manca un’espressione accanto al segno di confronto",
    "Faltan ideas clave: menciona al menos %lld.": {
      one: "Mancano concetti chiave: menzionane almeno %lld.",
      other: "Mancano concetti chiave: menzionane almeno %lld.",
    },
    "Fracción no válida":
      "Frazione non valida",
    "Hay demasiados valores: escribe solo las soluciones, separadas por comas.":
      "Ci sono troppi valori: scrivi solo le soluzioni, separate da virgole.",
    "Hay un «=» donde no corresponde: aquí se espera solo una expresión":
      "C’è un «=» dove non serve: qui è attesa solo un’espressione",
    "Hay un «{{ }}» vacío en la plantilla.":
      "C’è un «{{ }}» vuoto nel modello.",
    "Hay una desigualdad («%@») donde no corresponde: aquí se espera solo una expresión":
      "C’è una disequazione («%@») dove non serve: qui è attesa solo un’espressione",
    "Incluiste algún intervalo que no cumple: prueba un punto de cada intervalo en la expresión original.":
      "Hai incluso un intervallo che non soddisfa la condizione: prova un punto di ogni intervallo nell’espressione originale.",
    "La base del logaritmo debe ser positiva y distinta de 1":
      "La base del logaritmo deve essere positiva e diversa da 1",
    "La base del logaritmo no es válida (%@)":
      "La base del logaritmo non è valida (%@)",
    "La coordenada %@ está bien, pero la %@ no coincide.":
      "La coordinata %1$@ è giusta, ma %2$@ non coincide.",
    "La coordenada %@ está bien, pero la %@ tiene el signo al revés.":
      "La coordinata %1$@ è giusta, ma %2$@ ha il segno sbagliato.",
    "La coordenada %@ está bien.":
      "La coordinata %@ è giusta.",
    "La coordenada %@ no coincide.":
      "La coordinata %@ non coincide.",
    "La coordenada %@ tiene el signo al revés.":
      "La coordinata %@ ha il segno sbagliato.",
    "La cosecante no está definida en ese ángulo":
      "La cosecante non è definita per quell’angolo",
    "La cotangente no está definida en ese ángulo":
      "La cotangente non è definita per quell’angolo",
    "La expresión es demasiado compleja o tiene demasiados niveles anidados":
      "L’espressione è troppo complessa o ha troppi livelli annidati",
    "La expresión es demasiado larga (máximo %@ caracteres)":
      "L’espressione è troppo lunga (massimo %@ caratteri)",
    "La expresión es demasiado larga o complicada":
      "L’espressione è troppo lunga o complicata",
    "La expresión está incompleta: falta algo después de «%@»":
      "L’espressione è incompleta: manca qualcosa dopo «%@»",
    "La expresión no puede empezar con «%@»":
      "L’espressione non può iniziare con «%@»",
    "La expresión tiene demasiados niveles anidados":
      "L’espressione ha troppi livelli annidati",
    "La operación no está definida":
      "L’operazione non è definita",
    "La plantilla usa «%@», pero esa variable no está definida (variables: %@).":
      "Il modello usa «%1$@», ma questa variabile non è definita (variabili: %2$@).",
    "La plantilla usa «%@», pero esa variable no está definida.":
      "Il modello usa «%@», ma questa variabile non è definita.",
    "La raíz de un número negativo no es real":
      "La radice di un numero negativo non è reale",
    "La raíz de índice par de un número negativo no es real":
      "La radice di indice pari di un numero negativo non è reale",
    "La respuesta es demasiado larga.":
      "La risposta è troppo lunga.",
    "La respuesta es demasiado larga: escríbela de forma más corta.":
      "La risposta è troppo lunga: scrivila in modo più breve.",
    "La restricción está vacía":
      "Il vincolo è vuoto",
    "La secante no está definida en ese ángulo":
      "La secante non è definita per quell’angolo",
    "La suma no está definida (∞ − ∞)":
      "La somma non è definita (∞ − ∞)",
    "La tangente no está definida en ese ángulo":
      "La tangente non è definita per quell’angolo",
    "La unidad no corresponde: se esperaba una unidad de %@ (%@).":
      "L’unità non corrisponde: era attesa un’unità di %1$@ (%2$@).",
    "La unidad no corresponde: se esperaba una unidad de %@.":
      "L’unità non corrisponde: era attesa un’unità di %@.",
    "La variable «%@» está definida dos veces.":
      "La variabile «%@» è definita due volte.",
    "La variable «%@» no encontró ninguna fracción con esos límites.":
      "La variabile «%@» non ha trovato alcuna frazione entro questi limiti.",
    "La variable «%@» no tiene ningún valor posible con %lld decimales entre %@ y %@.":
      "La variabile «%1$@» non ha alcun valore possibile con %2$lld decimali tra %3$@ e %4$@.",
    "La variable «%@» no tiene ningún valor posible: el rango excluye todo.":
      "La variabile «%@» non ha alcun valore possibile: l’intervallo esclude tutto.",
    "La variable «%@» no tiene opciones para elegir.":
      "La variabile «%@» non ha opzioni tra cui scegliere.",
    "La variable «%@» tiene el rango al revés (min %@ > max %@).":
      "La variabile «%1$@» ha l’intervallo invertito (min %2$@ > max %3$@).",
    "La variable «%@» tiene un rango real no válido.":
      "La variabile «%@» ha un intervallo reale non valido.",
    "La varianza y la desviación típica muestrales necesitan al menos 2 datos":
      "La varianza e la deviazione standard campionarie richiedono almeno 2 dati",
    "Las coordenadas %@ y %@ están bien.":
      "Le coordinate %1$@ e %2$@ sono giuste.",
    "Las coordenadas deben ser números, sin letras (aparece «%@»).":
      "Le coordinate devono essere numeri, senza lettere (compare «%@»).",
    "Los datos deben ser números finitos":
      "I dati devono essere numeri finiti",
    "Los extremos deben ser números, sin letras (aparece «%@»).":
      "Gli estremi devono essere numeri, senza lettere (compare «%@»).",
    "Los extremos están al revés: el menor va primero.":
      "Gli estremi sono invertiti: il minore va per primo.",
    "Los grados de libertad deben ser un número positivo":
      "I gradi di libertà devono essere un numero positivo",
    "Los intervalos están bien, pero revisa los extremos.":
      "Gli intervalli sono giusti, ma controlla gli estremi.",
    "Los intervalos están bien, pero revisa los extremos: en x = %@ debe ir corchete [ ].":
      "Gli intervalli sono giusti, ma controlla gli estremi: per x = %@ ci vuole la parentesi quadra [ ].",
    "Los intervalos están bien, pero revisa los extremos: en x = %@ debe ir paréntesis ( ).":
      "Gli intervalli sono giusti, ma controlla gli estremi: per x = %@ ci vuole la parentesi tonda ( ).",
    "Los valores están bien, pero el orden importa.":
      "I valori sono giusti, ma l’ordine conta.",
    "Los valores son los correctos, pero la cantidad de repeticiones no coincide.":
      "I valori sono corretti, ma il numero di ripetizioni non coincide.",
    "Mencionaste %lld de %lld ideas clave: te falta incluir alguna.":
      "Hai menzionato %1$lld su %2$lld concetti chiave: te ne manca qualcuno.",
    "Ninguna coordenada coincide: revisa el procedimiento.":
      "Nessuna coordinata coincide: controlla il procedimento.",
    "No aparece ninguna de las ideas clave que se esperan.":
      "Non compare nessuno dei concetti chiave attesi.",
    "No conozco la función «%@»":
      "Non riconosco la funzione «%@»",
    "No conozco la función «%@». ¿Quisiste decir «%@»?":
      "Non riconosco la funzione «%1$@». Volevi dire «%2$@»?",
    "No encontré ningún intervalo.":
      "Non ho trovato nessun intervallo.",
    "No entiendo el signo de comparación «%@».":
      "Non capisco il segno di confronto «%@».",
    "No entiendo tu respuesta.":
      "Non capisco la tua risposta.",
    "No entiendo «%@» como intervalo: usa notación como (1, 3] o desigualdades como x < 3.":
      "Non capisco «%@» come intervallo: usa una notazione come (1, 3] oppure disequazioni come x < 3.",
    "No entiendo «%@» en este lugar":
      "Non capisco «%@» in questo punto",
    "No es correcto.":
      "Non è corretto.",
    "No existe la raíz cuadrada (real) de un número negativo":
      "Non esiste la radice quadrata (reale) di un numero negativo",
    "No hay moda: ningún valor se repite":
      "Non c’è moda: nessun valore si ripete",
    "No hay una moda única: %@ se repiten %lld veces cada uno":
      "Non c’è una moda unica: %1$@ si ripetono %2$lld volte ciascuno",
    "No he podido comprobar a tiempo si tu ecuación tiene las mismas soluciones que la esperada: escríbela de forma más sencilla.":
      "Non sono riuscito a verificare in tempo se la tua equazione ha le stesse soluzioni di quella attesa: scrivila in forma più semplice.",
    "No pude leer el extremo «%@» (%@).":
      "Non sono riuscito a leggere l’estremo «%1$@» (%2$@).",
    "No pude leer la coordenada «%@».":
      "Non sono riuscito a leggere la coordinata «%@».",
    "No pude leer la coordenada «%@»: %@.":
      "Non sono riuscito a leggere la coordinata «%1$@»: %2$@.",
    "No pude leer tu ecuación. Escribe una ecuación con un solo «=», por ejemplo y = 2x + 1.":
      "Non sono riuscito a leggere la tua equazione. Scrivi un’equazione con un solo «=», ad esempio y = 2x + 1.",
    "No pude leer tu ecuación: %@. Escribe una ecuación con un solo «=», por ejemplo y = 2x + 1.":
      "Non sono riuscito a leggere la tua equazione: %@. Scrivi un’equazione con un solo «=», ad esempio y = 2x + 1.",
    "No pude leer tu expresión.":
      "Non sono riuscito a leggere la tua espressione.",
    "No pude leer tu expresión: %@. Usa * para multiplicar, ^ para potencias, / para fracciones, y sqrt(), sin(), ln()… para funciones.":
      "Non sono riuscito a leggere la tua espressione: %@. Usa * per moltiplicare, ^ per le potenze, / per le frazioni e sqrt(), sin(), ln()… per le funzioni.",
    "No pude leer tu intervalo.":
      "Non sono riuscito a leggere il tuo intervallo.",
    "No pude leer tu respuesta como un número.":
      "Non sono riuscito a leggere la tua risposta come numero.",
    "No pude leer tu respuesta.":
      "Non sono riuscito a leggere la tua risposta.",
    "No pude leer «%@»":
      "Non sono riuscito a leggere «%@»",
    "No pude leer «%@» (%@)":
      "Non sono riuscito a leggere «%1$@» (%2$@)",
    "No pude leer «%@» como un número: %@.":
      "Non sono riuscito a leggere «%1$@» come numero: %2$@.",
    "No pude leer «%@»: %@.":
      "Non sono riuscito a leggere «%1$@»: %2$@.",
    "No puedo comprobar esta respuesta con la precisión solicitada. Pide revisar el ejercicio.":
      "Non posso verificare questa risposta con la precisione richiesta. Chiedi di controllare l’esercizio.",
    "No reconozco el símbolo «%@»":
      "Non riconosco il simbolo «%@»",
    "No reconozco la unidad «%@».":
      "Non riconosco l’unità «%@».",
    "No se pudo cumplir las restricciones (%@) tras %lld intentos: revisa que los rangos de las variables las permitan.":
      "Impossibile soddisfare i vincoli (%1$@) dopo %2$lld tentativi. Controlla che gli intervalli delle variabili lo consentano.",
    "No se pudo interpretar el intervalo esperado del ejercicio («%@»).":
      "Impossibile interpretare l’intervallo atteso dall’esercizio («%@»).",
    "No se pudo interpretar el punto esperado del ejercicio («%@»).":
      "Impossibile interpretare il punto atteso dall’esercizio («%@»).",
    "No se pudo interpretar la ecuación esperada del ejercicio («%@»).":
      "Impossibile interpretare l’equazione attesa dall’esercizio («%@»).",
    "No se pudo interpretar la respuesta esperada del ejercicio («%@»).":
      "Impossibile interpretare la risposta attesa dall’esercizio («%@»).",
    "No se puede calcular el módulo con divisor 0":
      "Impossibile calcolare il modulo con divisore 0",
    "No se puede dividir entre cero":
      "Impossibile dividere per zero.",
    "Número mal escrito":
      "Numero scritto male",
    "Número mal escrito: tiene dos puntos decimales":
      "Numero scritto male: ha due separatori decimali",
    "Parece que cortaste los decimales en lugar de redondear.":
      "Sembra che tu abbia troncato i decimali invece di arrotondare.",
    "Parece que cortaste los decimales en lugar de redondear; escribe el valor exacto o redondea al final.":
      "Sembra che tu abbia troncato i decimali invece di arrotondare; scrivi il valore esatto o arrotonda alla fine.",
    "Parece que escribiste los ángulos en grados, pero aquí se leen en radianes: usa el símbolo ° (por ejemplo sin(30°)) o pasa el ángulo a radianes.":
      "Sembra che tu abbia scritto gli angoli in gradi, ma qui vengono letti in radianti: usa il simbolo ° (ad esempio sin(30°)) o converti l’angolo in radianti.",
    "Parece que escribiste los ángulos en radianes, pero aquí se leen en grados: pasa el ángulo a grados (π rad = 180°).":
      "Sembra che tu abbia scritto gli angoli in radianti, ma qui vengono letti in gradi: converti l’angolo in gradi (π rad = 180°).",
    "Parece que intercambiaste «%@» y «%@» (es la ecuación de la inversa).":
      "Sembra che tu abbia scambiato «%1$@» e «%2$@» (è l’equazione dell’inversa).",
    "Parece que mezclaste porcentaje y fracción (factor 100).":
      "Sembra che tu abbia confuso percentuale e frazione (fattore 100).",
    "Parece que multiplicaste por 100 de más: revisa si la respuesta va en porcentaje o como fracción.":
      "Sembra che tu abbia moltiplicato per 100 di troppo: controlla se la risposta va espressa in percentuale o come frazione.",
    "Parece que olvidaste pasar a porcentaje: la respuesta está multiplicada por 100.":
      "Sembra che tu abbia dimenticato di convertire in percentuale: la risposta è moltiplicata per 100.",
    "Parece que te faltó elevar al cuadrado.":
      "Sembra che tu abbia dimenticato di elevare al quadrato.",
    "Parece que te faltó sacar la raíz cuadrada.":
      "Sembra che tu abbia dimenticato di estrarre la radice quadrata.",
    "Parece que usaste el recíproco: ¿invertiste el numerador y el denominador?":
      "Sembra che tu abbia usato il reciproco: hai scambiato numeratore e denominatore?",
    "Parece que usaste grados donde la respuesta está en radianes.":
      "Sembra che tu abbia usato i gradi dove la risposta è in radianti.",
    "Parece que usaste radianes donde la respuesta está en grados.":
      "Sembra che tu abbia usato i radianti dove la risposta è in gradi.",
    "Revisa la conversión de unidades: el número coincide pero la unidad escrita (%@) no equivale a %@.":
      "Controlla la conversione delle unità: il numero coincide, ma l’unità scritta (%1$@) non equivale a %2$@.",
    "Revisa la conversión de unidades: el número coincide pero la unidad escrita (%@) no equivale a la esperada.":
      "Controlla la conversione delle unità: il numero coincide, ma l’unità scritta (%@) non equivale a quella attesa.",
    "Revisa los signos de las coordenadas.":
      "Controlla i segni delle coordinate.",
    "Si es una diferencia de temperatura, está bien (una variación de 1 K es una variación de 1 °C); si es una temperatura, recuerda que K = °C + %@.":
      "Se è una differenza di temperatura va bene (una variazione di 1 K equivale a 1 °C); se è una temperatura, ricorda che K = °C + %@.",
    "Sobra un paréntesis de cierre «%@»":
      "C’è una parentesi chiusa «%@» di troppo",
    "Sobra una barra de valor absoluto «|»":
      "C’è una barra di valore assoluto «|» di troppo",
    "Sobra una coma o punto y coma: aquí no se admiten listas":
      "C’è una virgola o un punto e virgola di troppo: qui non sono ammessi elenchi",
    "Subíndice no válido":
      "Pedice non valido",
    "Sí hay solución: revisa si descartaste un valor que en realidad era válido.":
      "Una soluzione c’è: controlla se hai scartato un valore che in realtà era valido.",
    "Te falta incluir alguna parte de la solución: revisa la tabla de signos, ese intervalo también cumple.":
      "Manca una parte della soluzione: controlla la tabella dei segni, anche quell’intervallo è valido.",
    "Te falta una solución: revisa si descartaste un valor válido o si la ecuación tiene más de una raíz.":
      "Manca una soluzione: controlla se hai scartato un valore valido o se l’equazione ha più di una radice.",
    "Te faltan %lld soluciones.": {
      one: "Manca %lld soluzione.",
      other: "Mancano %lld soluzioni.",
    },
    "Tienes las coordenadas %@ y %@ intercambiadas: el orden es (%@).":
      "Hai scambiato le coordinate %1$@ e %2$@: l’ordine è (%3$@).",
    "Tu conjunto no coincide con la solución: rehaz la tabla de signos, marca los valores críticos y une solo los intervalos que cumplen.":
      "Il tuo insieme non coincide con la soluzione: rifai la tabella dei segni, segna i valori critici e unisci solo gli intervalli che soddisfano la disequazione.",
    "Tu conjunto no coincide: acertaste %lld de %lld.":
      "Il tuo insieme non coincide: hai indovinato %1$lld su %2$lld.",
    "Tu conjunto no coincide: ningún valor es correcto.":
      "Il tuo insieme non coincide: nessun valore è corretto.",
    "Tu decimal es una aproximación del valor exacto: escribe el valor exacto (fracción o radical) o usa más cifras.":
      "Il tuo decimale è un’approssimazione del valore esatto: scrivi il valore esatto (frazione o radice) o usa più cifre.",
    "Tu decimal es una aproximación del valor exacto: escribe el valor exacto (fracción, raíz, π…).":
      "Il tuo decimale è un’approssimazione del valore esatto: scrivi il valore esatto (frazione, radice, π…).",
    "Tu expresión depende de «%@», pero la respuesta es un número: revisa el procedimiento.":
      "La tua espressione dipende da «%@», ma la risposta è un numero: controlla il procedimento.",
    "Tu expresión difiere de la correcta por un factor de 10^%@.":
      "La tua espressione differisce da quella corretta di un fattore 10^%@.",
    "Tu expresión es el doble de la correcta: revisa si te sobra un factor 2.":
      "La tua espressione è il doppio di quella corretta: controlla se c’è un fattore 2 di troppo.",
    "Tu expresión es el recíproco de la correcta: ¿intercambiaste numerador y denominador?":
      "La tua espressione è il reciproco di quella corretta: hai scambiato numeratore e denominatore?",
    "Tu expresión es la mitad de la correcta: revisa si te falta un factor 2.":
      "La tua espressione è la metà di quella corretta: controlla se manca un fattore 2.",
    "Tu expresión es un múltiplo constante de la correcta: revisa el coeficiente.":
      "La tua espressione è un multiplo costante di quella corretta: controlla il coefficiente.",
    "Tu expresión se diferencia de la correcta en 1: revisa el término independiente.":
      "La tua espressione differisce da quella corretta di 1: controlla il termine noto.",
    "Tu expresión se diferencia de la correcta en una constante: revisa el término independiente.":
      "La tua espressione differisce da quella corretta per una costante: controlla il termine noto.",
    "Tu lista no coincide.":
      "Il tuo elenco non coincide.",
    "Tu lista no coincide: acertaste %lld de %lld.":
      "Il tuo elenco non coincide: hai indovinato %1$lld su %2$lld.",
    "Tu número coincide con el resultado expresado en %@, pero aquí se pide en %@: convierte la unidad y escríbela.":
      "Il tuo numero coincide con il risultato espresso in %1$@, ma qui è richiesto in %2$@: converti l’unità e scrivila.",
    "Tu número coincide con el resultado expresado en %@, pero aquí se pide en %@: convierte la unidad.":
      "Il tuo numero coincide con il risultato espresso in %1$@, ma qui è richiesto in %2$@: converti l’unità.",
    "Tu número es una aproximación decimal del valor exacto: escribe el valor exacto (fracción, raíz, π…).":
      "Il tuo numero è un’approssimazione decimale del valore esatto: scrivi il valore esatto (frazione, radice, π…).",
    "Tu respuesta difiere por un factor de 100.":
      "La tua risposta differisce di un fattore 100.",
    "Tu respuesta difiere por un factor de 10^%@: revisa la coma decimal o la conversión de unidades.":
      "La tua risposta differisce di un fattore 10^%@: controlla la virgola decimale o la conversione delle unità.",
    "Tu respuesta es el doble de la correcta: revisa si te sobra un factor 2.":
      "La tua risposta è il doppio di quella corretta: controlla se c’è un fattore 2 di troppo.",
    "Tu respuesta es la mitad de la correcta: revisa si te falta un factor 2.":
      "La tua risposta è la metà di quella corretta: controlla se manca un fattore 2.",
    "Tu respuesta tiene la letra «%@»: aquí se espera un número (o una expresión numérica como sqrt(2)/2).":
      "La tua risposta contiene il carattere «%@»: qui è atteso un numero (o un’espressione numerica come sqrt(2)/2).",
    "Tus valores coinciden donde las dos expresiones existen, pero el dominio no es el mismo: revisa raíces, logaritmos, valores absolutos y denominadores.":
      "I tuoi valori coincidono dove entrambe le espressioni esistono, ma il dominio non è lo stesso: controlla radici, logaritmi, valori assoluti e denominatori.",
    "Un intervalo con los dos extremos iguales solo existe como [a, a].":
      "Un intervallo con i due estremi uguali esiste solo come [a, a].",
    "Un intervalo tiene solo dos extremos, por ejemplo (2, 5).":
      "Un intervallo ha solo due estremi, ad esempio (2, 5).",
    "Un punto de %lld coordenadas se escribe así: %@. Tú escribiste %lld valor(es).":
      "Un punto con %1$lld coordinate si scrive così: %2$@. Hai inserito %3$lld valori.",
    "Una de las coordenadas no es un número real.":
      "Una delle coordinate non è un numero reale.",
    "Una ecuación lleva un solo signo «=»":
      "Un’equazione ha un solo segno «=»",
    "Une los intervalos con el símbolo ∪ (puedes escribir la letra U): por ejemplo (-inf, -2) U (4, inf).":
      "Unisci gli intervalli con il simbolo ∪ (puoi scrivere la lettera U): ad esempio (-inf, -2) U (4, inf).",
    "Uno de tus valores no es solución: sustitúyelo en la ecuación original y revisa el dominio (¿solución extraña?).":
      "Uno dei tuoi valori non è una soluzione: sostituiscilo nell’equazione originale e controlla il dominio (soluzione estranea?).",
    "Usa solo la variable %@ (no «%@»).":
      "Usa solo la variabile %1$@ (non «%2$@»).",
    "Usa solo las variables %@ (no «%@»).":
      "Usa solo le variabili %1$@ (non «%2$@»).",
    "Usa una sola variable en las desigualdades (aparecen «%@» y «%@»).":
      "Usa una sola variabile nelle disequazioni (compaiono sia «%1$@» che «%2$@»).",
    "aceleración":
      "accelerazione",
    "acosh solo existe para x ≥ 1":
      "acosh è definito solo per x ≥ 1",
    "atan2(0, 0) no está definido":
      "atan2(0, 0) non è definito",
    "atanh solo existe para |x| < 1":
      "atanh è definito solo per |x| < 1",
    "calor específico":
      "calore specifico",
    "cantidad de sustancia":
      "quantità di sostanza",
    "cantidad por masa":
      "quantità per massa",
    "capacidad térmica":
      "capacità termica",
    "capacitancia":
      "capacità elettrica",
    "carga eléctrica":
      "carica elettrica",
    "chi2cdf(a, b, gl), por ejemplo chi2cdf(0, 3.84, 1)":
      "chi2cdf(a, b, gl), ad esempio chi2cdf(0, 3.84, 1)",
    "chi2pdf no está definida en x = 0 con menos de 2 grados de libertad":
      "chi2pdf non è definita in x = 0 con meno di 2 gradi di libertà",
    "chi2pdf(x, gl)":
      "chi2pdf(x, gl)",
    "concentración molar":
      "concentrazione molare",
    "constante de los gases":
      "costante dei gas",
    "corriente eléctrica":
      "corrente elettrica",
    "densidad":
      "densità",
    "energía":
      "energia",
    "frecuencia":
      "frequenza",
    "fuerza":
      "forza",
    "indefinido":
      "indefinito",
    "invnorm(0.975) o invnorm(p, μ, σ)":
      "invnorm(0.975) o invnorm(p, μ, σ)",
    "invt(p, gl), por ejemplo invt(0.975, 10)":
      "invt(p, gl), ad esempio invt(0.975, 10)",
    "k debe ser un número entero":
      "k deve essere un numero intero",
    "longitud":
      "lunghezza",
    "masa":
      "massa",
    "masa molar":
      "massa molare",
    "nCr necesita números no negativos":
      "nCr richiede numeri non negativi",
    "nPr necesita números no negativos":
      "nPr richiede numeri non negativi",
    "normalcdf(-1.96, 1.96) o normalcdf(a, b, μ, σ)":
      "normalcdf(-1.96, 1.96) o normalcdf(a, b, μ, σ)",
    "potencia":
      "potenza",
    "presión":
      "pressione",
    "resistencia":
      "resistenza",
    "tcdf(a, b, gl), por ejemplo tcdf(-2, 2, 10)":
      "tcdf(a, b, gl), ad esempio tcdf(-2, 2, 10)",
    "temperatura":
      "temperatura",
    "tiempo":
      "tempo",
    "una cantidad sin unidades":
      "una grandezza senza unità",
    "velocidad":
      "velocità",
    "voltaje":
      "tensione",
    "volumen":
      "volume",
    "«%@» es un texto (%@), no un número: no se puede usar en una cuenta.":
      "«%1$@» è un testo (%2$@), non un numero: non si può usare in un calcolo.",
    "«%@» necesita %lld argumentos y recibió %lld: por ejemplo %@":
      "«%1$@» richiede %2$lld argomenti e ne ha ricevuti %3$lld: ad esempio %4$@",
    "«%@» necesita 1 argumento y recibió %lld: por ejemplo %@":
      "«%1$@» richiede 1 argomento e ne ha ricevuti %2$lld: ad esempio %3$@",
    "«%@» necesita al menos %lld argumentos y recibió %lld: por ejemplo %@":
      "«%1$@» richiede almeno %2$lld argomenti e ne ha ricevuti %3$lld: ad esempio %4$@",
    "«%@» necesita al menos 1 argumento y recibió %lld: por ejemplo %@":
      "«%1$@» richiede almeno 1 argomento e ne ha ricevuti %2$lld: ad esempio %3$@",
    "«%@» necesita el número de cifras entre paréntesis: por ejemplo {{%@(2):x}}.":
      "«%1$@» richiede il numero di cifre tra parentesi: ad esempio {{%2$@(2):x}}.",
    "«%@» necesita entre %lld y %lld argumentos y recibió %lld: por ejemplo %@":
      "«%1$@» richiede tra %2$lld e %3$lld argomenti e ne ha ricevuti %4$lld: ad esempio %5$@",
    "«%@» necesita paréntesis: por ejemplo %@":
      "«%1$@» richiede le parentesi: ad esempio %2$@",
    "«%@» recibe demasiados argumentos":
      "«%@» riceve troppi argomenti",
    "«%@» recibió %lld argumento(s) y no los admite":
      "«%1$@» ha ricevuto %2$lld argomento/i e non li accetta",
    "«%@» tiene la letra «%@»: escribe solo números (o expresiones numéricas), separados por comas":
      "«%1$@» contiene il carattere «%2$@»: scrivi solo numeri (o espressioni numeriche), separati da virgole",
    "«mod» necesita un número a cada lado (por ejemplo 7 mod 3)":
      "«mod» richiede un numero su ciascun lato (ad esempio 7 mod 3)",
    "ángulo":
      "angolo",
    "área":
      "area",
  },
}
