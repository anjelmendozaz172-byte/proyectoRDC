// CONTROLADOR DE FACTURACIÓN DE PRODUCTOS TECNOLÓGICOS
function mostrar() {
    let item1 = document.getElementById('prod1'); // 1er combobox
    let item2 = document.getElementById('prod2'); // 2do combobox
    let item3 = document.getElementById('prod3'); // 3er combobox
    
    // --- EVALUACIÓN DE ITEM 1 ---
    let valUnit1 = parseFloat(item1.value) || 0;
    let cant1 = parseFloat(document.getElementById('cant01').value) || 0;
    
    if (item1.selectedIndex == 0) {
        document.getElementById('desc01').value = "";
        document.getElementById('vau01').value = 0;
        document.getElementById('vat01').value = 0;
    } else {
        document.getElementById('desc01').value = item1.options[item1.selectedIndex].text;
        document.getElementById('vau01').value = valUnit1;
        document.getElementById('vat01').value = (cant1 * valUnit1).toFixed(0);
    }

    // --- EVALUACIÓN DE ITEM 2 ---
    let valUnit2 = parseFloat(item2.value) || 0;
    let cant2 = parseFloat(document.getElementById('cant02').value) || 0;
    
    if (item2.selectedIndex == 0) {
        document.getElementById('desc02').value = "";
        document.getElementById('vau02').value = 0;
        document.getElementById('vat02').value = 0;
    } else {
        document.getElementById('desc02').value = item2.options[item2.selectedIndex].text;
        document.getElementById('vau02').value = valUnit2;
        document.getElementById('vat02').value = (cant2 * valUnit2).toFixed(0);
    }

    // --- EVALUACIÓN DE ITEM 3 ---
    let valUnit3 = parseFloat(item3.value) || 0;
    let cant3 = parseFloat(document.getElementById('cant03').value) || 0;
    
    if (item3.selectedIndex == 0) {
        document.getElementById('desc03').value = "";
        document.getElementById('vau03').value = 0;
        document.getElementById('vat03').value = 0;
    } else {
        document.getElementById('desc03').value = item3.options[item3.selectedIndex].text;
        document.getElementById('vau03').value = valUnit3;
        document.getElementById('vat03').value = (cant3 * valUnit3).toFixed(0);
    }

    // --- CÁLCULO DE ADICIONALES ---
    let totaladic0 = 0;
    if (document.getElementById('checkbox1').checked) {
        totaladic0 += 45000; // Valor del Mouse
    }
    if (document.getElementById('checkbox2').checked) {
        totaladic0 += 120000; // Valor de los Auriculares
    }
    if (document.getElementById('checkbox3').checked) {
        totaladic0 += 85000; // Valor del Hub USB
    }
    document.getElementById('adic0').value = totaladic0;

    // --- VARIABLES DE CÓMPUTO GENERAL ---
    let subtotalProd1 = parseFloat(document.getElementById('vat01').value) || 0;
    let subtotalProd2 = parseFloat(document.getElementById('vat02').value) || 0;
    let subtotalProd3 = parseFloat(document.getElementById('vat03').value) || 0;

    // CALCULAR VALOR SUBTOTAL GENERAL
    let subtotalGeneral = subtotalProd1 + subtotalProd2 + subtotalProd3 + totaladic0;
    document.getElementById('subt').value = subtotalGeneral.toFixed(0);
    
    // CALCULAR IVA (19%)
    let valorIva = subtotalGeneral * 0.19;
    document.getElementById('iva').value = valorIva.toFixed(0);
    
    // CALCULAR DESCUENTO SEGÚN FORMA DE PAGO
    let valorDescuento = 0;
    if (document.getElementById('radio1').checked) {
        valorDescuento = subtotalGeneral * 0.10; // 10% Descuento por Efectivo
    } else if (document.getElementById('radio2').checked) {
        valorDescuento = 0; // Nequi sin descuento
    } else if (document.getElementById('radio3').checked) {
        valorDescuento = 0; // Tarjeta sin descuento
    }
    document.getElementById('desc').value = valorDescuento.toFixed(0);

    // CALCULAR NETO PAGO (Subtotal + IVA - Descuento)
    let netoPago = subtotalGeneral + valorIva - valorDescuento;
    document.getElementById('neto').value = netoPago.toFixed(0);
}

// ALERTA DE CONFIRMACIÓN DE ENVÍO
function generar() {
    let cliente = document.getElementById('nom_cli').value;
    let documento = document.getElementById('num_doc').value;

    if(cliente === "" || documento === "") {
        swal("Campos Incompletos", "Por favor llene el nombre y el documento del cliente.", "error");
    } else {
        let total = document.getElementById('neto').value;
        swal("¡Factura Procesada!", "Estimado " + cliente + ", su orden de tecnología por un valor neto de $" + total + " COP ha sido registrada exitosamente.", "success");
    }
}