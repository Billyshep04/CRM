<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfilePhoneTest extends TestCase
{
    use RefreshDatabase;

    public function test_staff_can_set_change_and_clear_their_profile_phone(): void
    {
        $this->seed(RolePermissionSeeder::class);
        $admin = User::factory()->create(['name' => 'Billy', 'email' => 'billy@example.com']);
        $admin->roles()->attach(Role::query()->where('slug', 'admin')->firstOrFail());

        $this->actingAs($admin)->putJson('/api/account/profile', [
            'name' => 'Billy',
            'email' => 'billy@example.com',
            'phone' => ' 01271 442096 ',
        ])->assertOk()->assertJsonPath('user.phone', '01271 442096');
        $this->assertDatabaseHas('users', ['id' => $admin->id, 'phone' => '01271 442096']);

        $this->actingAs($admin)->getJson('/api/auth/me')->assertOk()->assertJsonPath('phone', '01271 442096');

        $this->actingAs($admin)->putJson('/api/account/profile', [
            'name' => 'Billy',
            'email' => 'billy@example.com',
            'phone' => '',
        ])->assertOk()->assertJsonPath('user.phone', null);

        // Leaving the phone out keeps the saved number
        $admin->update(['phone' => '01271 000000']);
        $this->actingAs($admin)->putJson('/api/account/profile', ['name' => 'Billy', 'email' => 'billy@example.com'])
            ->assertOk()->assertJsonPath('user.phone', '01271 000000');
    }

    public function test_profile_phone_is_limited_to_50_characters(): void
    {
        $user = User::factory()->create(['email' => 'long@example.com']);

        $this->actingAs($user)->putJson('/api/account/profile', [
            'name' => 'Someone',
            'email' => 'long@example.com',
            'phone' => str_repeat('1', 51),
        ])->assertStatus(422)->assertJsonValidationErrors('phone');
    }
}
