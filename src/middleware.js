import { NextResponse } from "next/server";

export function middleware(request) {
    const { pathname } = request.nextUrl;

    // Si el usuario intenta entrar a rutas protegidas
    const protectedRoutes = ["/inicio", "/envios", "/productos", "/ingresos", "/reporte", "/dashboard", "/admin"];
    
    // Si la ruta está protegida y no tiene un "indicador" de sesión
    // (Opcional: puedes crear una cookie pequeña al loguearte solo para el middleware)
    if (protectedRoutes.some(route => pathname.startsWith(route))) {
        // Si no tienes una cookie de "isLoggedIn", redirige
        if (!request.cookies.has("isLoggedIn")) {
            return NextResponse.redirect(new URL("/", request.url));
        }
    }

    return NextResponse.next();
}
// import { NextResponse } from "next/server";


// export function middleware(request) {
//     const token = request.cookies.get("__session");

//     if (!token) {
//         return NextResponse.redirect(new URL("/", request.url));
//     }

//     return NextResponse.next();
// }

// export const config = {
//     matcher: ["/inicio", "/envios", "/productos", "/ingresos", "/reporte","/dasboard", "/admin"],
// };