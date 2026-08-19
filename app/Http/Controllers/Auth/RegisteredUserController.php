<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     */
    public function store(Request $request): RedirectResponse
{
    $request->validate([
        'first_name' => 'required|string|max:255',
        'middle_name' => 'nullable|string|max:255',
        'last_name' => 'required|string|max:255',
        'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
        'password' => ['required', 'confirmed', Rules\Password::min(8)->mixedCase()->numbers()->symbols()],
        'user_status' => 'required|string',
        'course' => 'required|string',
        'target_job' => 'required|string',
    ]);

    $user = User::create([
        'first_name' => $request->first_name,
        'middle_name' => $request->middle_name,
        'last_name' => $request->last_name,
        'name' => trim("{$request->first_name} {$request->middle_name} {$request->last_name}"), // optional para compatible pa rin sa dating $user->name
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'user_status' => $request->user_status,
        'course' => $request->course,
        'target_job' => $request->target_job,
    ]);

    event(new Registered($user));

    return redirect()->route('register')->with('success', 'Registration successful!');
}
}