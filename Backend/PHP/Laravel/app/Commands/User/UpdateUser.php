<?php

namespace App\Commands\User;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Contracts\Commands\CreatedFromRequest;
use App\Contracts\Commands\PerformsCommand;
use App\Models\User;

class UpdateUser implements CreatedFromRequest, PerformsCommand
{
    /**
     * @param User $user
     * @param array $attributes
     * @param array|null $competencies
     * @param array|null $improvements
     * @param array|null $resources
     * @param array|null $participation
     * @param string|null $lastSeenAt
     */
    public function __construct(
        protected readonly User $user,
        protected readonly array $attributes,
        protected readonly ?array $competencies = null,
        protected readonly ?array $improvements = null,
        protected readonly ?array $resources = null,
        protected readonly ?array $participation = null,
        protected readonly ?string $lastSeenAt = null
    )
    {}

    /**
     * @return User
     */
    public function perform(): User
    {
        DB::transaction(function () {
            if ($this->competencies !== null) {
                $this->user->competencies()->sync($this->competencies);
            }

            if ($this->improvements !== null) {
                $this->user->improvements()->sync($this->improvements);
            }

            if ($this->resources !== null) {
                $this->user->resources()->sync($this->resources);
            }

            if ($this->participation !== null) {
                $this->user->participation()->sync($this->participation);
            }

            if ($this->lastSeenAt !== null) {
                $this->user->last_seen_at = now();
            }

            $this->user->fill($this->attributes)->save();
        });

        return $this->user->refresh();
    }

    /**
     * @param Request $request
     * @return static
     */
    public static function fromRequest(Request $request): static
    {
        $attributes = $request->only([
            'name',
            'lastname',
            'patronymic',
            'email',
            'status',
            'slogan',
            'birthday',
            'education',
            'work',
            'website',
            'address',
            'city',
            'region',
            'latitude',
            'longitude',
            'promo_description',
            'about',
            'meta',
        ]);

        return new static(
            $request->user(),
            $attributes,
            $request->input('competencies'),
            $request->input('improvements'),
            $request->input('resources'),
            $request->input('participation'),
            $request->input('last_seen_at')
        );
    }
}
