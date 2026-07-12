<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Str;

class SocialAuthController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback()
    {
        try {
            $googleUser = Socialite::driver('google')->user();

            $user = User::where('google_id', $googleUser->id)
                ->orWhere('email', $googleUser->email)
                ->first();

            if (!$user) {
                $user = User::create([
                    'name' => $googleUser->name,
                    'email' => $googleUser->email,
                    'google_id' => $googleUser->id,
                    'password' => null, // Password can be null for social login
                    'email_verified_at' => now(), // Assume Google verified their email
                ]);
            } elseif (!$user->google_id) {
                // Link Google ID if email already exists
                $user->update(['google_id' => $googleUser->id]);
            }

            Auth::login($user, true);

            if ($user->role === 'admin') {
                return redirect()->intended(route('dashboard', absolute: false));
            }

            return redirect()->intended(route('profile.edit', absolute: false));

        } catch (\Exception $e) {
            return redirect('/login')->with('error', 'Authentication failed. Please try again.');
        }
    }
}
