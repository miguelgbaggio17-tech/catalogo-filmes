<?php

namespace Database\Seeders;

use App\Models\Movie;
use Illuminate\Database\Seeder;

class MoviesSeeder extends Seeder
{
    public function run(): void
    {
        $movies = [
            [
                'name' => 'Interestelar',
                'synopsis' => 'Uma equipe de astronautas viaja através de um buraco de minhoca em busca de um novo lar para a humanidade.',
                'year' => 2014,
                'category_id' => 1,
                'cover' => 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
                'link' => 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
                'user_id' => 1
            ],
            [
                'name' => 'Matrix',
                'synopsis' => 'Um programador descobre que a realidade como ele conhece é uma simulação criada por máquinas.',
                'year' => 1999,
                'category_id' => 2,
                'cover' => 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
                'link' => 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
                'user_id' => 2
            ],
            [
                'name' => 'A Origem',
                'synopsis' => 'Um especialista em invadir sonhos recebe a missão de implantar uma ideia na mente de um empresário.',
                'year' => 2010,
                'category_id' => 3,
                'cover' => 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
                'link' => 'https://www.youtube.com/watch?v=YoHD9XEInc0',
                'user_id' => 1
            ],
            [
                'name' => 'O Senhor dos Anéis: A Sociedade do Anel',
                'synopsis' => 'Um jovem hobbit recebe a missão de destruir um poderoso anel antes que ele caia nas mãos do Senhor do Escuro.',
                'year' => 2001,
                'category_id' => 4,
                'cover' => 'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',
                'link' => 'https://www.youtube.com/watch?v=V75dMMIW2B4',
                'user_id' => 2
            ],
            [
                'name' => 'O Poderoso Chefão',
                'synopsis' => 'A história de uma poderosa família mafiosa e das disputas internas que ameaçam seu império.',
                'year' => 1972,
                'category_id' => 5,
                'cover' => 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
                'link' => 'https://www.youtube.com/watch?v=UaVTIH8mujA',
                'user_id' => 2
            ],
        ];

        foreach ($movies as $movie) {
            Movie::updateOrCreate(
                ['name' => $movie['name'], 'user_id' => $movie['user_id']],
                $movie
            );
        }
    }
}
