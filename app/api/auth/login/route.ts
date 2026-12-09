import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  AUTH_SESSION_VALUE,
  validateAdminCredentials,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email = "", password = "" } = body;

    if (!validateAdminCredentials(String(email), String(password))) {
      return NextResponse.json(
        { message: "Correo o contraseña incorrectos." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      message: "Sesión iniciada correctamente",
      user: { email: String(email).trim().toLowerCase() },
    });

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: AUTH_SESSION_VALUE,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 horas
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || "Error al iniciar sesión" },
      { status: 500 }
    );
  }
}
