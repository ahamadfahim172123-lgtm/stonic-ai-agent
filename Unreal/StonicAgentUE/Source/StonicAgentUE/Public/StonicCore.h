#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "StonicCore.generated.h"

class UStaticMeshComponent;
class UPointLightComponent;
class USceneComponent;
class UMaterialInstanceDynamic;

/**
 * Procedural, code-built sci-fi agent placeholder.
 * Replace the primitive components with a licensed skeletal mesh for
 * photorealistic character animation and facial performance.
 */
UCLASS()
class STONICAGENTUE_API AStonicCore : public AActor
{
    GENERATED_BODY()

public:
    AStonicCore();

protected:
    virtual void BeginPlay() override;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Core")
    TObjectPtr<USceneComponent> SceneRoot;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Character")
    TObjectPtr<UStaticMeshComponent> Torso;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Character")
    TObjectPtr<UStaticMeshComponent> Head;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Character")
    TObjectPtr<UStaticMeshComponent> LeftEye;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Character")
    TObjectPtr<UStaticMeshComponent> RightEye;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Character")
    TObjectPtr<UStaticMeshComponent> ChestCore;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Character")
    TObjectPtr<UStaticMeshComponent> LeftShoulder;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Character")
    TObjectPtr<UStaticMeshComponent> RightShoulder;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Effects")
    TObjectPtr<UStaticMeshComponent> Halo;

    UPROPERTY(VisibleAnywhere, Category = "Stonic|Effects")
    TObjectPtr<UPointLightComponent> CoreLight;

    UPROPERTY(EditAnywhere, Category = "Stonic|Animation")
    float HoverAmplitude = 9.0f;

    UPROPERTY(EditAnywhere, Category = "Stonic|Animation")
    float HoverSpeed = 1.25f;

    UPROPERTY(EditAnywhere, Category = "Stonic|Animation")
    float RotationSpeed = 12.0f;

    UPROPERTY(EditAnywhere, Category = "Stonic|Effects")
    FLinearColor AccentColor = FLinearColor(0.02f, 0.72f, 1.0f, 1.0f);

    FVector InitialLocation;
    TObjectPtr<UMaterialInstanceDynamic> EyeMaterial;
    TObjectPtr<UMaterialInstanceDynamic> CoreMaterial;

public:
    virtual void Tick(float DeltaSeconds) override;
};