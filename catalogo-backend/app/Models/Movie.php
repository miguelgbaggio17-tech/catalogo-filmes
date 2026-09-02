<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Movie extends Model
{
    use SoftDeletes;
    protected $fillable = [
        'id',
        'name',
        'synopsis',
        'year',
        'category_id',
        'cover',
        'link',
        'user_id'
    ];
    protected function casts(): array
    {
        return [
            'year' => 'integer',
        ];
    }
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
