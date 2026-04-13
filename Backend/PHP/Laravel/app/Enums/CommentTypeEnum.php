<?php

namespace App\Enums;

use Illuminate\Support\Str;

enum CommentTypeEnum: string
{
    case DEFAULT = 'default';
    case QUESTION = 'question';
    case SUGGESTION = 'suggestion';
    case OPINION = 'opinion';

    public function label(): string
    {
        return match($this) {
            self::DEFAULT => 'Default',
            self::QUESTION => 'Question',
            self::SUGGESTION => 'Suggestion',
            self::OPINION => 'Opinion',
        };
    }

    /**
     * Get all values ​​of enum.
     *
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }

    /**
     * Получить все ключи во множественном числе (например: questions, suggestions).
     * Для DEFAULT — оставить 'default' (не plural).
     *
     * @return array<string>
     */
    public static function pluralKeys(): array
    {
        return array_map(
            fn ($case) => $case === self::DEFAULT ? 'default' : Str::plural($case->value),
            self::cases()
        );
    }

    /**
     * Получить строку для роутов: "questions|suggestions|opinions|default"
     *
     * @return string
     */
    public static function routePattern(): string
    {
        return implode('|', self::pluralKeys());
    }

    /**
     * Получить ассоциативный массив: ['questions' => 'question', 'default' => 'default']
     *
     * @return array<string, string>
     */
    public static function mapPluralToValue(): array
    {
        $map = [];
        foreach (self::cases() as $case) {
            $key = $case === self::DEFAULT ? 'default' : Str::plural($case->value);
            $map[$key] = $case->value;
        }
        return $map;
    }

    /**
     * Преобразовать плуральное имя (во множественном числе) (например, 'questions') в enum.
     *
     * @param string $pluralKey
     * @return self|null
     */
    public static function fromPlural(string $pluralKey): ?self
    {
        $map = self::mapPluralToValue();
        if (!isset($map[$pluralKey])) {
            return null;
        }
        return self::tryFrom($map[$pluralKey]);
    }
}
