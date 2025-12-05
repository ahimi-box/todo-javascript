<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TaskSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
      DB::table('tasks')->insert([
        // --- フォルダID:1（仕事） ---
        [
          'folder_id' => 1,
          'title' => '企画書を作成',
          'status' => 0,
          'due_date' => '2025-12-01',
          'created_at' => now(),
          'updated_at' => now(),
        ],
        [
          'folder_id' => 1,
          'title' => 'クライアントへメール返信',
          'status' => 0,
          'due_date' => null,
          'created_at' => now(),
          'updated_at' => now(),
        ],
        // --- フォルダID:2（家事） ---
        [
          'folder_id' => 2,
          'title' => '買い物に行く',
          'status' => 0,
          'due_date' => '2025-11-30',
          'created_at' => now(),
          'updated_at' => now(),
        ],
        [
          'folder_id' => 2,
          'title' => '洗濯物をたたむ',
          'status' => 0,
          'due_date' => null,
          'created_at' => now(),
          'updated_at' => now(),
        ],
        // --- フォルダID:3（学習） ---
        [
          'folder_id' => 3,
          'title' => 'Reactの学習',
          'status' => 0,
          'due_date' => '2025-12-05',
          'created_at' => now(),
          'updated_at' => now(),
        ],
        [
          'folder_id' => 3,
          'title' => 'Laravelの復習',
          'status' => 0,
          'due_date' => null,
          'created_at' => now(),
          'updated_at' => now(),
        ],
      ]);
    }
}
