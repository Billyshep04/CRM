<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * What the website is built with: wordpress, custom (Web Stamp CMS custom code) or other.
     * Existing WordPress websites are backfilled; everything else stays null until someone sets it.
     */
    public function up(): void
    {
        Schema::table('websites', function (Blueprint $table) {
            $table->string('platform', 30)->nullable()->after('environment');
        });

        DB::table('websites')->where('wordpress_enabled', true)->update(['platform' => 'wordpress']);
    }

    public function down(): void
    {
        Schema::table('websites', function (Blueprint $table) {
            $table->dropColumn('platform');
        });
    }
};
