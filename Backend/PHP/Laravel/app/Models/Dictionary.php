<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Dictionary extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'description',
    ];

    // Scopes

    /**
     * @param  Builder $query
     * @param  string $name
     * @return Builder
     */
    public function scopeSearchByName(Builder $query, string $name): Builder
    {
        return $query->where('name', 'ILIKE', '%' . trim($name) . '%');
    }
}
