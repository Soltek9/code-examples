<?php

namespace App\DTO\User;

use Spatie\LaravelData\Data;

class UserData extends Data
{
    public function __construct(
        public readonly string $name,
        public readonly ?string $lastname = null,
        public readonly ?string $patronymic = null,
        public readonly string $email,
        public readonly ?string $status = null,
        public readonly ?string $slogan = null,
        public readonly ?string $birthday = null,
        public readonly ?string $education = null,
        public readonly ?string $work = null,
        public readonly ?string $website = null,
        public readonly ?string $address = null,
        public readonly ?string $city = null,
        public readonly ?string $region = null,
        public readonly ?float $latitude = 0.0,
        public readonly ?float $longitude = 0.0,
        public readonly ?string $promo_description = null,
        public readonly ?string $about = null,
        public readonly ?array $meta = null,
    ) {}
}
