<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FolderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
      DB::table('folders')->insert([
        ['title' => '仕事'],
        ['title' => '家事'],
        ['title' => '学習'],
        ['title' => '買い物'],
      ]);

    }
}
