import { useState } from 'react';
import AuthShell from "@/components/CommonComponents/AuthShell";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from 'lucide-react';
import { useSignUpMutation } from '@/redux/api/api';

import { toast } from 'sonner';
import { Link, useNavigate } from 'react-router-dom';






const Signup = () => {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [signUp, { isLoading }] = useSignUpMutation();  

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleSubmit = async () => {
        const formData = {
            name,
            email,
            password,
            phone,
            address,
            role: 'user',
        };
        
        try {
           await signUp(formData).unwrap();
            toast.success('Signup Successful');
            navigate('/login');
          
        } catch (error) {
            toast.error('All fields are required');
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
           
        }
    };

    const field = "h-11 rounded-xl";

    return (
        <AuthShell
            title="Create your account"
            subtitle="Join OkayBike and start riding in minutes."
            footer={<>Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link></>}
        >
            <form
                className="space-y-4"
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                }}
            >
                <div className="space-y-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input id="name" placeholder="Jane Rider" value={name} onChange={(e) => setName(e.target.value)} className={field} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" placeholder="you@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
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
                            className={`${field} pr-10`}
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
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" placeholder="+880…" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" placeholder="City, area" value={address} onChange={(e) => setAddress(e.target.value)} className={field} />
                    </div>
                </div>
                <Button type="submit" className="h-11 w-full rounded-xl font-semibold" disabled={isLoading}>
                    {isLoading ? 'Creating account…' : 'Create account'}
                </Button>
            </form>
        </AuthShell>
    );
};

export default Signup;
