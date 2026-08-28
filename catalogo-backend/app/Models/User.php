<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class User extends Model
{
    use SoftDeletes;
    protected $fillable = [
        'id',
        'username'
    ];
    public function movies()
    {
        return $this->hasMany(Movie::class);
    }
}
