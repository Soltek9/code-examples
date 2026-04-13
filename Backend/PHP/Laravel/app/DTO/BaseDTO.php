<?php

namespace App\DTO;

use Illuminate\Http\Request;
use Spatie\LaravelData\Dto;
use ReflectionClass;
use InvalidArgumentException;

abstract class BaseDTO extends Dto
{
    /**
     * Create a DTO instance from an HTTP Request.
     * Must be implemented by concrete classes to specify exact fields.
     *
     * @param Request $request
     * @return static
     */
    abstract public static function fromRequest(Request $request): static; // Validate data before passing it to the DTO

    /**
     * Magic getter: Allows accessing protected properties as if they were public
     *
     * @param string $name
     * @return mixed
     */
    public function __get(string $name)
    {
        if (property_exists($this, $name)) {
            return $this->{$name};
        }

        throw new InvalidArgumentException("Property {$name} does not exist");
    }

    /**
     * Convert the DTO to an array.
     *
     * @return array
     */
    public function toArray(): array
    {
        $data = [];
        $reflectionClass = new ReflectionClass($this); // Get the reflection of the current class
        $properties = $reflectionClass->getProperties(\ReflectionProperty::IS_PUBLIC); // Get the public properties of the class

        // Iterate over the properties and add them to the data array
        foreach ($properties as $property) {
            $propertyName = $property->getName();
            // Handle nested DTOs or collections if necessary, this is a basic recursive approach
            $value = $this->$propertyName;
            if ($value instanceof Arrayable) {
                $data[$propertyName] = $value->toArray();
            } else {
                $data[$propertyName] = $value;
            }
        }

        return $data;
    }

    /**
     * Convert the DTO to a JSON string.
     * Supports JSON serialization
     *
     * @param int $options
     * @return string
     */
    public function toJson($options = 0): string
    {
        return json_encode($this->toArray(), $options);
    }
}
