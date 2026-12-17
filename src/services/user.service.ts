import supabase from "../config/supabase";

export class UserService {
  async getWorkers() {
    const { data, error } = await supabase
      .from("profiles")
      .select()
      .eq("role", "worker");

    if (error) throw new Error(error.message);

    return data ?? [];
  }
}
