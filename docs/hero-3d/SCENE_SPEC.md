# Hero 3D · Dirección técnica

**Estado:** preproducción, sin consumir créditos de Higgsfield ni publicar en producción.

## Dirección de arte
Conservar figura coleccionable y accesorios existentes, con una carcasa realmente transparente (sin cartulina opaca ni impresión de textos), fondo blanco, interfaz en negro y tipografía móvil azul Klein #002FA7 pasando por detrás del objeto. La referencia visual generada es conceptual y no una aprobación de la semejanza exacta de la figura.

## Separación de escena
- L0: fondo blanco de la página
- L1: marquee de texto en DOM por detrás del canvas
- L2: carcasa posterior transparente PET
- L3: elementos opacos independientes (figura, portátil, móvil, muestras, cuaderno, lápiz, gato)
- L4: carcasa frontal transparente con nervaduras y reflejos
- L5: interfaz de texto y enlaces en DOM

Los reflejos deben dejar leer el texto en los huecos; el personaje no debe volverse semitransparente.

## Convención de modelo
GLB con coordenadas Y arriba, Z hacia la cámara, origen centrado, geometría de carcasa y elementos independientes. Objetivo de nodos: BlisterFront, BlisterBack, Character, Laptop, Phone, Swatches, Notebook, Pencil, Cat. Sin panel opaco ni textura del embalaje que oculte las letras.

## Comportamiento
Movimiento idle limitado y sutil; arrastre con yaw ±55°, easing, hover ligero; controles táctiles que preservan el scroll, flechas de teclado y Home para centrar. Desactivar la animación automática cuando se solicita movimiento reducido y pausar al salir del viewport. Fallback accesible si WebGL falla. DPR limitado y materiales optimizados.

## Criterios de aprobación
1. Transparencia verdadera sobre texto en movimiento.
2. Figura centrada y grande a 375, 768 y 1440 px, sin clipping.
3. Rotación genuina con volumen, sin deformar la imagen frontal.
4. Safari iOS, Android, escritorio, teclado y reduced-motion comprobados.
5. Next.js build validado antes de publicar.

## Material de preproducción
Entregable generado en conversación: `hero_3d_preproduccion.zip`, que contiene la referencia visual, `hero_blister_blockout.glb` (maqueta geométrica con materiales transparentes), especificación detallada y script para regenerar el GLB. Este GLB **no** es la figura final; contiene volúmenes guía, sin parecido real con el personaje.

Higgsfield Tripo H3.1 Image to 3D identificado, pero **no ejecutado**. El presupuesto consultado fue 9 créditos por una generación PBR, sujeto a verificación actual al autorizar el gasto.