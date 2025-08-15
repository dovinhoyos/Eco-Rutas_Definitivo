import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

export default function Register() {
  const { register: signup } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  return (
    <div className="min-h-screen grid place-items-center bg-slate-50">
      <Card className="w-full max-w-md p-6 space-y-4">
        <h1 className="text-2xl font-semibold">Crear cuenta</h1>
        <form
          onSubmit={handleSubmit(async (data: any) => {
            try {
              await signup(data.email, data.password, data.fullName);
              toast.success("Cuenta creada");
            } catch (e: any) {
              toast.error(e.message ?? "Error al registrarse");
            }
          })}
          className="space-y-3"
        >
          <div>
            <Input placeholder="Tu nombre" {...register("fullName")} />
            {errors.fullName && (
              <p className="text-sm text-red-600">
                {errors.fullName.message as string}
              </p>
            )}
          </div>
          <div>
            <Input placeholder="email@dominio.com" {...register("email")} />
            {errors.email && (
              <p className="text-sm text-red-600">
                {errors.email.message as string}
              </p>
            )}
          </div>
          <div>
            <Input
              type="password"
              placeholder="********"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm text-red-600">
                {errors.password.message as string}
              </p>
            )}
          </div>
          <Button className="w-full" disabled={isSubmitting}>
            Crear cuenta
          </Button>
        </form>
      </Card>
    </div>
  );
}
