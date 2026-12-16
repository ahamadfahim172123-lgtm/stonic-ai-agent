#include "StonicCore.h"

#include "Components/PointLightComponent.h"
#include "Components/SceneComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "UObject/ConstructorHelpers.h"

namespace Stonic
{
    static UStaticMesh* LoadShape(const TCHAR* AssetPath)
    {
        static ConstructorHelpers::FObjectFinder<UStaticMesh> Shape(AssetPath);
        return Shape.Succeeded() ? Shape.Object : nullptr;
    }

    static void ConfigurePart(UStaticMeshComponent* Part, UStaticMesh* Mesh,
        const FVector& Location, const FVector& Scale)
    {
        if (!Part) return;
        Part->SetStaticMesh(Mesh);
        Part->SetRelativeLocation(Location);
        Part->SetRelativeScale3D(Scale);
        Part->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Part->SetCastShadow(true);
    }
}

AStonicCore::AStonicCore()
{
    PrimaryActorTick.bCanEverTick = true;

    SceneRoot = CreateDefaultSubobject<USceneComponent>(TEXT("SceneRoot"));
    SetRootComponent(SceneRoot);

    const auto Sphere = Stonic::LoadShape(TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    const auto Cylinder = Stonic::LoadShape(TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));

    Torso = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Torso"));
    Torso->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(Torso, Sphere, FVector(0, 0, 92), FVector(0.72f, 0.48f, 1.0f));

    Head = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Head"));
    Head->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(Head, Sphere, FVector(0, 0, 205), FVector(0.48f, 0.43f, 0.53f));

    LeftEye = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("LeftEye"));
    LeftEye->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(LeftEye, Sphere, FVector(-19, 38, 210), FVector(0.075f, 0.045f, 0.055f));

    RightEye = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("RightEye"));
    RightEye->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(RightEye, Sphere, FVector(19, 38, 210), FVector(0.075f, 0.045f, 0.055f));

    ChestCore = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("ChestCore"));
    ChestCore->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(ChestCore, Sphere, FVector(0, 43, 112), FVector(0.19f, 0.055f, 0.19f));

    LeftShoulder = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("LeftShoulder"));
    LeftShoulder->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(LeftShoulder, Sphere, FVector(-57, 0, 140), FVector(0.34f, 0.34f, 0.34f));

    RightShoulder = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("RightShoulder"));
    RightShoulder->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(RightShoulder, Sphere, FVector(57, 0, 140), FVector(0.34f, 0.34f, 0.34f));

    Halo = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Halo"));
    Halo->SetupAttachment(SceneRoot);
    Stonic::ConfigurePart(Halo, Cylinder, FVector(0, 0, 210), FVector(0.95f, 0.025f, 0.025f));
    Halo->SetRelativeRotation(FRotator(90, 0, 0));

    CoreLight = CreateDefaultSubobject<UPointLightComponent>(TEXT("CoreLight"));
    CoreLight->SetupAttachment(SceneRoot);
    CoreLight->SetRelativeLocation(FVector(0, 58, 112));
    CoreLight->SetIntensity(1800.0f);
    CoreLight->SetAttenuationRadius(420.0f);
    CoreLight->SetLightColor(FLinearColor(0.02f, 0.55f, 1.0f));
}

void AStonicCore::BeginPlay()
{
    Super::BeginPlay();
    InitialLocation = GetActorLocation();

    auto ApplyGlow = [this](UStaticMeshComponent* Component, const FName Name,
                            const float Strength) -> UMaterialInstanceDynamic*
    {
        if (!Component || !Component->GetMaterial(0)) return nullptr;
        auto* Material = UMaterialInstanceDynamic::Create(Component->GetMaterial(0), this);
        Material->SetVectorParameterValue(TEXT("Color"), AccentColor);
        Material->SetVectorParameterValue(TEXT("EmissiveColor"), AccentColor * Strength);
        Component->SetMaterial(0, Material);
        return Material;
    };

    EyeMaterial = ApplyGlow(LeftEye, TEXT("EyeGlow"), 8.0f);
    if (RightEye && EyeMaterial) RightEye->SetMaterial(0, EyeMaterial);
    CoreMaterial = ApplyGlow(ChestCore, TEXT("ChestGlow"), 18.0f);
    if (Halo) ApplyGlow(Halo, TEXT("HaloGlow"), 4.0f);
}

void AStonicCore::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);

    const float Time = GetWorld()->GetTimeSeconds();
    FVector Position = InitialLocation;
    Position.Z += FMath::Sin(Time * HoverSpeed) * HoverAmplitude;
    SetActorLocation(Position);

    FRotator Rotation = GetActorRotation();
    Rotation.Yaw += RotationSpeed * DeltaSeconds;
    SetActorRotation(Rotation);

    const float Pulse = 0.72f + 0.28f * FMath::Sin(Time * 2.8f);
    if (CoreLight) CoreLight->SetIntensity(1800.0f * Pulse);
    if (CoreMaterial)
        CoreMaterial->SetVectorParameterValue(TEXT("EmissiveColor"), AccentColor * (14.0f * Pulse));
}