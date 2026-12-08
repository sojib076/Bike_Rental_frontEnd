/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import AuthShell from "@/components/CommonComponents/AuthShell";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from 'lucide-react';
import { useLoginMutation } from '@/redux/api/api';
import { loginSuccess } from '@/redux/features/AuthUser';
import { useAppDispatch } from '@/redux/hooks';
import { Link, useNavigate } from 'react-router-dom';
import ButtonLoadin from '@/components/CommonComponents/ButtonLoadin';
import { toast } from 'sonner';

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [login, { isLoading }] = useLoginMutation();

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    // Set default credentials based on the role
    const setDefaultCredentials = (role: 'user' | 'admin') => {
        if (role === 'user') {
            setEmail('user_1@gmail.com');
            setPassword('123');
        } else {
            setEmail('sojibdas123@gmail.com');
            setPassword('123');
        }
    };

    const handleSubmit = async () => {
        const formData = { email, password };

        try {
            const data = await login(formData).unwrap();
            dispatch(loginSuccess(data));
            navigate('/dashboard');
        } catch (err) {
            console.error("Login failed:", err);
            const error = err;
            toast.error((error as any)?.data?.message);
        }
    };

    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to manage your rentals and bookings."
            footer={<>Don't have an account? <Link to="/signup" className="font-semibold text-primary hover:underline">Sign up</Link></>}
        >
            <div className="mb-6 rounded-xl border border-dashed border-border bg-muted/50 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Demo accounts</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <Button variant="outline" onClick={() => setDefaultCredentials('user')} className="rounded-lg">
                        Use as User
                    </Button>
                    <Button variant="outline" onClick={() => setDefaultCredentials('admin')} className="rounded-lg">
                        Use as Admin
                    </Button>
                </div>
            </div>

            <form
                className="space-y-4"
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                }}
            >
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        placeholder="you@example.com"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 rounded-xl"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                        <Input
                            id="password"
                            placeholder="••••••••"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="h-11 rounded-xl pr-10"
                            required
                        />
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>
                <Button type="submit" className="h-11 w-full rounded-xl font-semibold" disabled={isLoading}>
                    {isLoading ? <ButtonLoadin /> : 'Log in'}
                </Button>
            </form>
        </AuthShell>
    );
};

export default Login;
