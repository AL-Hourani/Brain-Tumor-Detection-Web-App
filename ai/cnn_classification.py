import tensorflow as tf
from tensorflow.keras import layers, models

def build_super_cnn(input_shape=(224, 224, 3)):
    inputs = tf.keras.Input(shape=input_shape)

    # Block 1
    x = layers.Conv2D(32, (3,3), activation='relu', padding='same')(inputs)
    x = layers.BatchNormalization()(x)
    x = layers.Conv2D(32, (3,3), activation='relu', padding='same')(x)
    x = layers.MaxPooling2D()(x)

    # Residual Block
    shortcut = x
    x = layers.Conv2D(64, (3,3), activation='relu', padding='same')(x)
    x = layers.BatchNormalization()(x)
    x = layers.Conv2D(64, (3,3), activation='relu', padding='same')(x)
    x = layers.add([x, shortcut])  # residual connection
    x = layers.MaxPooling2D()(x)

    # Attention mechanism
    attention = layers.GlobalAveragePooling2D()(x)
    attention = layers.Dense(64, activation='relu')(attention)
    attention = layers.Dense(x.shape[-1], activation='sigmoid')(attention)
    attention = layers.Reshape((1, 1, x.shape[-1]))(attention)
    x = layers.multiply([x, attention])

    x = layers.Flatten()(x)
    x = layers.Dense(128, activation='relu')(x)
    x = layers.Dropout(0.5)(x)
    outputs = layers.Dense(1, activation='sigmoid')(x)

    model = models.Model(inputs, outputs)
    return model
