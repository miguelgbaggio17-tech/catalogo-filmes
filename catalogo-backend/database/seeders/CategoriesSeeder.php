<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategoriesSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Ação'],
            ['name' => 'Aventura'],
            ['name' => 'Comédia'],
            ['name' => 'Drama'],
            ['name' => 'Ficção Científica'],
            ['name' => 'Terror'],
            ['name' => 'Romance'],
            ['name' => 'Fantasia'],
            ['name' => 'Suspense'],
            ['name' => 'Animação'],
            ['name' => 'Documentário'],
            ['name' => 'Crime'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
