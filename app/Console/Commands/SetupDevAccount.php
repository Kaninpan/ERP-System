<?php

namespace App\Console\Commands;

use App\Enums\TeamRole;
use App\Models\Team;
use App\Models\User;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use RuntimeException;

#[Signature('app:setup-dev-account')]
#[Description('Create the local development user and team')]
class SetupDevAccount extends Command
{
    public function handle(): int
    {
        if ($this->laravel->isProduction()) {
            $this->components->error('The development account must not be created in production.');

            return self::FAILURE;
        }

        $user = DB::transaction(function (): User {
            $user = User::query()->firstOrNew(['email' => 'a@a.com']);
            $user->name = 'DEV Testing';
            $user->password = '1';
            $user->email_verified_at = Carbon::now();
            $user->save();

            $team = Team::query()->firstOrCreate(
                ['name' => 'DEV Testing'],
                ['is_personal' => false],
            );

            $team->members()->syncWithoutDetaching([
                $user->getKey() => ['role' => TeamRole::Owner->value],
            ]);

            if (! $user->switchTeam($team)) {
                throw new RuntimeException('Could not set DEV Testing as the current team.');
            }

            return $user;
        });

        $this->components->info('Development account is ready.');
        $this->line('Name: DEV Testing');
        $this->line('Email: a@a.com');
        $this->line('Password: 1');
        $this->line('Team: DEV Testing');

        return self::SUCCESS;
    }
}
