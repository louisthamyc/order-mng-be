import supabase from "../config/supabase";
import { User } from "../models/user";

export class AuthService {
  async signin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new Error(error.message);
    if (!data.session || !data.user) {
      throw new Error("Login did not return a session");
    }

    return {
      user: {
        id: data.user.id,
        email: data.user.email,
      },
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresAt: data.session.expires_at,
    };
  }

  async signup(user: User) {
    const { data, error } = await supabase.auth.signUp({
      email: user.email,
      password: user.password,
      options: {
        data: {
          name: user.name,
          phone_number: user.phone_number,
          role: user.role,
        },
      },
    });

    if (error) throw new Error(error.message);

    return {
      message: data.session
        ? "Account created"
        : "Account created; check your email to confirm it",
      userId: data.user?.id,
    };
  }

  async profile(id: string) {
    const { data, error } = await supabase
      .from("profiles")
      .select()
      .eq("id", id)
      .single();
    // PGRST116: .single() matched 0 rows or more than 1 row
    if (error?.code === "PGRST116") throw new Error("Profile not found");
    if (error) throw new Error(error.message);
    if (!data) {
      throw new Error("Unable to retrieve profile");
    }
    return data;
  }
}
